# Data-Driven Testing

**Main:** true

Data-driven testing separates your test logic from your test data. Instead of writing one test per data set, you write one test and feed it different data. This is one of the most practical testing techniques and a very common interview topic.

---

## What Is Data-Driven Testing?

**Without data-driven testing:**

```java
@Test
public void testLoginValid() {
    login("admin", "admin123");
    Assert.assertTrue(isLoggedIn());
}

@Test
public void testLoginInvalid() {
    login("admin", "wrongpass");
    Assert.assertFalse(isLoggedIn());
}

@Test
public void testLoginEmpty() {
    login("", "");
    Assert.assertFalse(isLoggedIn());
}
// 3 tests with identical logic, only data changes
```

**With data-driven testing:**

```java
@Test(dataProvider = "loginData")
public void testLogin(String username, String password, boolean shouldPass) {
    login(username, password);
    Assert.assertEquals(isLoggedIn(), shouldPass);
}
// 1 test, multiple data sets — much cleaner!
```

### Benefits

| Benefit | Explanation |
|---------|-------------|
| **Less code** | One test method handles many scenarios |
| **Easy to add cases** | Just add a row of data, no new test code |
| **Separation of concerns** | Test logic and test data are independent |
| **Better coverage** | Easy to add edge cases and boundary values |
| **Maintenance** | Fix test logic once, data stays separate |

---

## TestNG @DataProvider

`@DataProvider` is TestNG's built-in mechanism for supplying test data. It returns a 2D array where each row is a set of parameters for one test execution.

### Basic @DataProvider

```java
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

public class LoginTest {
    
    @DataProvider(name = "loginData")
    public Object[][] getLoginData() {
        return new Object[][] {
            {"admin", "admin123", true},
            {"user", "user123", true},
            {"admin", "wrongpass", false},
            {"", "admin123", false},
            {"admin", "", false},
            {"nonexistent", "password", false}
        };
    }
    
    @Test(dataProvider = "loginData")
    public void testLogin(String username, String password, boolean shouldPass) {
        System.out.println("Testing: " + username + " / " + password);
        
        // Enter credentials
        driver.findElement(By.id("username")).sendKeys(username);
        driver.findElement(By.id("password")).sendKeys(password);
        driver.findElement(By.id("loginBtn")).click();
        
        // Verify result
        if (shouldPass) {
            Assert.assertTrue(driver.getCurrentUrl().contains("/dashboard"),
                "Login should succeed for " + username);
        } else {
            Assert.assertTrue(driver.getCurrentUrl().contains("/login"),
                "Login should fail for " + username);
        }
    }
}
```

### How It Works

TestNG calls `testLogin()` **6 times** — once for each row in the data array:

```
Test Run 1: testLogin("admin", "admin123", true)
Test Run 2: testLogin("user", "user123", true)
Test Run 3: testLogin("admin", "wrongpass", false)
Test Run 4: testLogin("", "admin123", false)
Test Run 5: testLogin("admin", "", false)
Test Run 6: testLogin("nonexistent", "password", false)
```

Each run is reported as a separate test result.

```recall
Q: What is @DataProvider in TestNG? Write a basic example.
A: **@DataProvider** supplies test data to a test method. It returns a 2D Object array where each row is one set of test parameters.

```java
@DataProvider(name = "loginData")
public Object[][] getData() {
    return new Object[][] {
        {"admin", "pass123", true},
        {"bad_user", "wrong", false}
    };
}

@Test(dataProvider = "loginData")
public void testLogin(String user, String pass, boolean expected) {
    // This method runs ONCE per data row (2 times total)
    login(user, pass);
    Assert.assertEquals(isLoggedIn(), expected);
}
```
```

### DataProvider in a Separate Class

For larger projects, keep data providers in their own class:

```java
// DataProviders.java
public class DataProviders {
    
    @DataProvider(name = "loginData")
    public static Object[][] loginData() {  // Must be static when in separate class
        return new Object[][] {
            {"admin", "admin123", true},
            {"user", "user123", true},
            {"admin", "wrong", false}
        };
    }
    
    @DataProvider(name = "searchData")
    public static Object[][] searchData() {
        return new Object[][] {
            {"Selenium", 10},
            {"TestNG", 5},
            {"nonexistent_xyz", 0}
        };
    }
}

// LoginTest.java
public class LoginTest {
    
    @Test(dataProvider = "loginData", dataProviderClass = DataProviders.class)
    public void testLogin(String username, String password, boolean shouldPass) {
        // ...
    }
}
```

---

## Reading Test Data from Excel (Apache POI)

Excel is the most common format for storing test data in enterprise environments. Apache POI is the Java library for reading/writing Excel files.

### Maven Dependency

```xml
<dependency>
    <groupId>org.apache.poi</groupId>
    <artifactId>poi-ooxml</artifactId>
    <version>5.2.5</version>
</dependency>
```

### Excel File Structure

| Username | Password | Expected |
|----------|----------|----------|
| admin | admin123 | true |
| user | user123 | true |
| admin | wrong | false |
| | admin123 | false |

### ExcelReader Utility Class

```java
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import java.io.FileInputStream;
import java.io.IOException;

public class ExcelReader {
    
    public static Object[][] readExcel(String filePath, String sheetName) throws IOException {
        FileInputStream fis = new FileInputStream(filePath);
        Workbook workbook = new XSSFWorkbook(fis);
        Sheet sheet = workbook.getSheet(sheetName);
        
        int rowCount = sheet.getPhysicalNumberOfRows();
        int colCount = sheet.getRow(0).getPhysicalNumberOfCells();
        
        // Skip header row (row 0), so data starts at row 1
        Object[][] data = new Object[rowCount - 1][colCount];
        
        for (int i = 1; i < rowCount; i++) {
            Row row = sheet.getRow(i);
            for (int j = 0; j < colCount; j++) {
                Cell cell = row.getCell(j);
                if (cell == null) {
                    data[i - 1][j] = "";
                } else {
                    switch (cell.getCellType()) {
                        case STRING:
                            data[i - 1][j] = cell.getStringCellValue();
                            break;
                        case NUMERIC:
                            data[i - 1][j] = String.valueOf((int) cell.getNumericCellValue());
                            break;
                        case BOOLEAN:
                            data[i - 1][j] = String.valueOf(cell.getBooleanCellValue());
                            break;
                        default:
                            data[i - 1][j] = "";
                    }
                }
            }
        }
        
        workbook.close();
        fis.close();
        return data;
    }
}
```

### Using Excel Data with @DataProvider

```java
@DataProvider(name = "excelData")
public Object[][] getExcelData() throws IOException {
    return ExcelReader.readExcel(
        "src/test/resources/testdata/login_data.xlsx",
        "LoginTests"
    );
}

@Test(dataProvider = "excelData")
public void testLoginFromExcel(String username, String password, String expected) {
    boolean shouldPass = Boolean.parseBoolean(expected);
    
    driver.findElement(By.id("username")).sendKeys(username);
    driver.findElement(By.id("password")).sendKeys(password);
    driver.findElement(By.id("loginBtn")).click();
    
    if (shouldPass) {
        Assert.assertTrue(driver.getCurrentUrl().contains("/dashboard"));
    } else {
        Assert.assertTrue(driver.findElement(By.className("error")).isDisplayed());
    }
}
```

```recall
Q: How do you read test data from Excel in Java? What library is used?
A: Use **Apache POI** library to read Excel files (.xlsx).

Steps:
1. Add `poi-ooxml` Maven dependency
2. Create `FileInputStream` to open the file
3. Create `XSSFWorkbook` from the stream
4. Get the `Sheet` by name
5. Iterate `Rows` and `Cells` to extract data
6. Return as `Object[][]` for use with `@DataProvider`

```java
FileInputStream fis = new FileInputStream("data.xlsx");
Workbook wb = new XSSFWorkbook(fis);
Sheet sheet = wb.getSheet("LoginData");
Row row = sheet.getRow(1);
String value = row.getCell(0).getStringCellValue();
```
```

---

## Reading Test Data from CSV

CSV files are simpler than Excel and work well for straightforward test data.

### CSV File (login_data.csv)

```
username,password,shouldPass
admin,admin123,true
user,user123,true
admin,wrongpass,false
,admin123,false
admin,,false
```

### CSV Reader Utility

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

public class CSVReader {
    
    public static Object[][] readCSV(String filePath) throws IOException {
        List<String[]> data = new ArrayList<>();
        
        try (BufferedReader br = new BufferedReader(new FileReader(filePath))) {
            String line;
            boolean isHeader = true;
            
            while ((line = br.readLine()) != null) {
                if (isHeader) {
                    isHeader = false;  // Skip header row
                    continue;
                }
                String[] values = line.split(",", -1);  // -1 keeps empty values
                data.add(values);
            }
        }
        
        return data.toArray(new Object[0][]);
    }
}
```

### Using CSV Data with @DataProvider

```java
@DataProvider(name = "csvData")
public Object[][] getCSVData() throws IOException {
    return CSVReader.readCSV("src/test/resources/testdata/login_data.csv");
}

@Test(dataProvider = "csvData")
public void testLoginFromCSV(String username, String password, String shouldPass) {
    System.out.println("Testing: " + username + " / " + password + " → " + shouldPass);
    // ... test logic
}
```

---

## Parameterization via testng.xml

For simple parameters (like environment URL or browser name), use `@Parameters` instead of `@DataProvider`:

```xml
<!-- testng.xml -->
<suite name="Suite">
    <test name="Chrome Tests">
        <parameter name="browser" value="chrome"/>
        <parameter name="baseUrl" value="https://staging.example.com"/>
        <classes>
            <class name="com.tests.LoginTest"/>
        </classes>
    </test>
    <test name="Firefox Tests">
        <parameter name="browser" value="firefox"/>
        <parameter name="baseUrl" value="https://staging.example.com"/>
        <classes>
            <class name="com.tests.LoginTest"/>
        </classes>
    </test>
</suite>
```

```java
public class LoginTest {
    WebDriver driver;
    
    @BeforeMethod
    @Parameters({"browser", "baseUrl"})
    public void setUp(String browser, String baseUrl) {
        switch (browser) {
            case "chrome":
                driver = new ChromeDriver();
                break;
            case "firefox":
                driver = new FirefoxDriver();
                break;
        }
        driver.get(baseUrl);
    }
    
    @Test
    public void testLogin() {
        // Test code — runs on both Chrome and Firefox
    }
}
```

### @Parameters vs @DataProvider

| Feature | @Parameters | @DataProvider |
|---------|------------|-------------|
| Data source | testng.xml | Java method |
| Best for | Config values (browser, URL) | Test data (username, password) |
| Multiple data sets | One set per `<test>` block | Multiple rows per method |
| Flexibility | Simple, limited | Full control, dynamic |

```recall
Q: What is the difference between @Parameters and @DataProvider in TestNG?
A: | @Parameters | @DataProvider |
|---|---|
| Values from **testng.xml** | Values from a **Java method** |
| Best for **config** (browser, URL, env) | Best for **test data** (usernames, passwords) |
| **One** set of values per `<test>` block | **Multiple** rows, each runs the test separately |
| Simple, static | Flexible, can read from Excel/CSV/DB |

Use **@Parameters** for environment configuration. Use **@DataProvider** for data-driven test scenarios.
```

---

## Complete Data-Driven Example

### Project Structure

```
src/
├── test/
│   ├── java/
│   │   └── com/
│   │       ├── dataproviders/
│   │       │   └── LoginDataProvider.java
│   │       ├── pages/
│   │       │   └── LoginPage.java
│   │       ├── tests/
│   │       │   └── LoginTest.java
│   │       └── utils/
│   │           └── ExcelReader.java
│   └── resources/
│       └── testdata/
│           └── login_data.xlsx
```

### LoginDataProvider.java

```java
public class LoginDataProvider {
    
    @DataProvider(name = "validLogins")
    public static Object[][] validLogins() {
        return new Object[][] {
            {"admin", "admin123"},
            {"manager", "mgr456"},
            {"user", "user789"}
        };
    }
    
    @DataProvider(name = "invalidLogins")
    public static Object[][] invalidLogins() {
        return new Object[][] {
            {"admin", "wrongpass", "Invalid password"},
            {"nonexistent", "pass123", "User not found"},
            {"", "admin123", "Username is required"},
            {"admin", "", "Password is required"},
            {"admin' OR '1'='1", "pass", "Invalid credentials"}  // SQL injection test!
        };
    }
    
    @DataProvider(name = "excelLogins")
    public static Object[][] excelLogins() throws IOException {
        return ExcelReader.readExcel(
            "src/test/resources/testdata/login_data.xlsx", 
            "Sheet1"
        );
    }
}
```

### LoginTest.java

```java
public class LoginTest extends BaseTest {
    LoginPage loginPage;
    
    @BeforeMethod
    public void navigateToLogin() {
        driver.get("https://example.com/login");
        loginPage = new LoginPage(driver);
    }
    
    @Test(dataProvider = "validLogins", dataProviderClass = LoginDataProvider.class)
    public void testValidLogin(String username, String password) {
        DashboardPage dashboard = loginPage.loginAs(username, password);
        Assert.assertTrue(dashboard.isLogoutDisplayed(),
            "Login should succeed for: " + username);
    }
    
    @Test(dataProvider = "invalidLogins", dataProviderClass = LoginDataProvider.class)
    public void testInvalidLogin(String username, String password, String expectedError) {
        loginPage.enterUsername(username);
        loginPage.enterPassword(password);
        loginPage.clickLogin();
        Assert.assertEquals(loginPage.getErrorMessage(), expectedError);
    }
}
```

---

## Common Interview Questions

### Q1: "What is data-driven testing?"

**Answer:** Data-driven testing separates test logic from test data. The same test script runs multiple times with different input data. This reduces code duplication, makes it easy to add test cases, and improves coverage. In TestNG, we use @DataProvider to supply test data from arrays, Excel files, CSV files, or databases.

### Q2: "How do you read data from Excel in Selenium?"

**Answer:** Using Apache POI library. Create a FileInputStream, open the workbook with XSSFWorkbook, get the sheet, iterate through rows and cells, and extract values. The data is returned as an Object[][] array for use with @DataProvider.

### Q3: "Can a DataProvider be in a different class?"

**Answer:** Yes. Make the DataProvider method `static`, and reference it in the @Test annotation with `dataProviderClass = ClassName.class`.

---

## Key Takeaways for Interviews

1. **Data-driven testing** = one test method + multiple data sets
2. **@DataProvider** returns `Object[][]` — each row is one test execution
3. Read from **Excel** using Apache POI; from **CSV** using BufferedReader
4. **@Parameters** for config (browser, URL); **@DataProvider** for test data
5. DataProviders can live in **separate classes** (must be static)
6. Each data row runs as a **separate test result** in reports
7. Data-driven testing dramatically **reduces code duplication** and **improves coverage**
8. Always include **edge cases** in your test data: empty strings, special characters, SQL injection strings

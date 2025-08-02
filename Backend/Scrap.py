import time
import mysql.connector
import undetected_chromedriver as uc
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


db_config = {
    "host": "sql12.freesqldatabase.com",
    "user": "sql12792893",
    "password": "MawEUV2hSJ",
    "database": "sql12792893"
}

def init_driver():
    options = uc.ChromeOptions()
    options.add_argument("--headless")  # optional: hide browser
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    driver = uc.Chrome(options=options)
    return driver

def connect_db():
    return mysql.connector.connect(**db_config)

def insert_job(cursor, title, company, location, date, job_type, tags):
    query = """
        INSERT INTO job (title, company, location, date, job_type, tags)
        VALUES (%s, %s, %s, %s, %s, %s)
    """
    cursor.execute(query, (title, company, location, date, job_type, tags))

def scrape_jobs():
    driver = init_driver()
    driver.get("https://www.actuarylist.com")

    try:
        WebDriverWait(driver, 20).until(
            EC.presence_of_element_located((By.CLASS_NAME, "job-card"))
        )
    except Exception as e:
        print("Timeout waiting for job cards to load:", e)
        driver.quit()
        return

    job_cards = driver.find_elements(By.CLASS_NAME, "job-card")
    print(f"Found {len(job_cards)} jobs")

    db = connect_db()
    cursor = db.cursor()

    for card in job_cards:
        try:
            title = card.find_element(By.CLASS_NAME, "job-title").text
            company = card.find_element(By.CLASS_NAME, "company-name").text
            location = card.find_element(By.CLASS_NAME, "location").text
            date = card.find_element(By.CLASS_NAME, "posting-date").text
            job_type = card.find_element(By.CLASS_NAME, "job-type").text
            tag_elements = card.find_elements(By.CLASS_NAME, "tag")
            tags = ", ".join([tag.text for tag in tag_elements])

            insert_job(cursor, title, company, location, date, job_type, tags)
        except Exception as e:
            print("Error scraping a job card:", e)

    db.commit()
    cursor.close()
    db.close()
    driver.quit()
    print("✅ Done scraping and inserting.")

if __name__ == "__main__":
    scrape_jobs()

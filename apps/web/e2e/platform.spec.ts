import { test, expect } from "@playwright/test";

const api = "http://localhost:3001";
const reco = "http://localhost:8000";

test("header sign-in opens a page with sign-in and account creation choices", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/auth$/);
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
  await page.getByRole("button", { name: "Create account", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();
  await expect(page.getByLabel("Your name")).toBeVisible();
  await page.getByRole("button", { name: "Sign in", exact: true }).first().click();
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
});

test("skill goals return clickable courses that cover missing skills", async ({ page, request }) => {
  const session = await request.post(`${api}/auth/login`, {
    data: { email: "admin@example.com", password: "Learn123!" },
  }).then((response) => response.json());
  const previous = await request.get(`${api}/skills/me`, {
    headers: { Authorization: `Bearer ${session.token}` },
  }).then((response) => response.json());

  await page.addInitScript(({ token, user }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  }, { token: session.token, user: session.user });
  await page.goto("/");
  await page.getByRole("button", { name: "Skill goals" }).click();
  await page.getByLabel("Skills you have").fill("Python");
  await page.getByLabel("Skills to gain").fill("Analytics, Machine Learning");
  await page.getByRole("button", { name: "Find my learning path" }).click();
  await expect(page.getByRole("status")).toContainText("Your learning path is ready");
  await expect(page.getByRole("button", { name: /Data Analytics and SQL/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Machine Learning Essentials/ })).toBeVisible();
  await page.getByRole("button", { name: /Data Analytics and SQL/ }).click();
  await expect(page.getByRole("heading", { name: "Data Analytics and SQL" })).toBeVisible();

  await request.put(`${api}/skills/me`, {
    headers: { Authorization: `Bearer ${session.token}` },
    data: { skills: previous.userSkills || [] },
  });
  await request.put(`${api}/skills/targets`, {
    headers: { Authorization: `Bearer ${session.token}` },
    data: { skills: previous.targetSkills || [] },
  });
});

test("signed-out learner can create an account, enroll, study lessons, pass a quiz, and earn a certificate", async ({ page, request }) => {
  const email = "playwright-journey@example.test";
  const password = "Learning123!";
  const existingSession = await request.post(`${api}/auth/login`, { data: { email, password } });
  const courses = await request.get(`${api}/courses`).then((r) => r.json());
  const course = courses.find((item:any) => item.title === "Machine Learning Essentials");
  expect(course).toBeTruthy();

  await page.goto("/");
  await page.locator("#catalog").getByRole("button", { name: new RegExp(course.title) }).click();
  await page.getByRole("button", { name: "Enroll in course" }).click();
  await expect(page).toHaveURL(/\/auth\?next=/);

  if (existingSession.ok()) {
    await page.getByLabel("Email address").fill(email);
    await page.getByLabel("Password").fill(password);
    await page.getByRole("button", { name: "Sign in", exact: true }).last().click();
  } else {
    await page.getByRole("button", { name: "Create account", exact: true }).click();
    await page.getByLabel("Your name").fill("Playwright Learner");
    await page.getByLabel("Email address").fill(email);
    await page.getByLabel("Password").fill(password);
    await page.getByRole("button", { name: "Create account", exact: true }).last().click();
  }

  await expect(page.getByRole("heading", { name: course.title })).toBeVisible();
  await expect(page.getByText("You are enrolled. Your learning journey starts now.")).toBeVisible();

  const details = await request.get(`${api}/courses/${course.id}`).then((r) => r.json());
  await expect(page.getByRole("heading", { name: "Quiz locked" })).toBeVisible();
  for (const lesson of details.lessons) {
    const panel = page.locator("details").filter({ hasText: lesson.title });
    await panel.locator("summary").click();
    await expect(panel.getByText(/Learning goals|PROJECT:/)).toBeVisible();
    if (lesson.videoUrl) await expect(page.getByTitle(lesson.title + " video lesson")).toBeVisible();
    await panel.getByRole("button", { name: "Mark lesson complete" }).click();
  }

  const answerKey = [0, 1, 1, 0, 0];
  const quiz = await request.get(`${api}/quizzes/${details.quizzes[0].id}`).then((r) => r.json());
  await expect(page.getByRole("heading", { name: "Course knowledge check" })).toBeVisible();
  for (let index = 0; index < quiz.items.length; index++) {
    const question = page.locator("fieldset").filter({ hasText: quiz.items[index].q });
    await question.getByRole("radio").nth(answerKey[index]).check();
  }
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.getByText(/Score: 100% · Passed/)).toBeVisible();
  await page.getByRole("button", { name: "My learning" }).click();
  await expect(page.getByText("Certificate earned")).toBeVisible();
  await page.getByRole("button", { name: "Profile" }).click();
  await expect(page.getByText(course.title, { exact: true })).toBeVisible();
  await expect(page.getByText(/Certificate LW-/)).toBeVisible();

  await page.getByRole("button", { name: "Sign out" }).click();
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in", exact: true }).last().click();
  await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();
});

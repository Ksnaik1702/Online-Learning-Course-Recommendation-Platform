import unittest
from fastapi.testclient import TestClient
import app

class RecommenderTests(unittest.TestCase):
    def setUp(self):
        self.client=TestClient(app.app)
        self.client.post("/_load",json={"courses":[{"id":"python","title":"Python programming","description":"Learn Python coding","skills":["Python"],"tags":["code"]},{"id":"sql","title":"SQL analytics","description":"Query data with SQL","skills":["SQL","Analytics"],"tags":["data"]},{"id":"ml","title":"Machine learning","description":"Build models with Python","skills":["Machine Learning","Python"],"tags":["AI"]}],"events":[{"userId":"learner-1","courseId":"python","event":"enroll"},{"userId":"learner-2","courseId":"sql","event":"enroll"},{"userId":"learner-2","courseId":"python","event":"view"}]})
    def test_similar_excludes_seed(self):
        ids=[x["id"] for x in self.client.get("/recommend/similar",params={"course_id":"python"}).json()["items"]]
        self.assertNotIn("python",ids)
    def test_cold_start_returns_popular(self):
        r=self.client.get("/recommend/user",params={"user_id":"new-user"}).json()
        self.assertEqual(r["strategy"],"popular-cold-start");self.assertTrue(r["items"])
    def test_skill_gap_only_suggests_missing_skills(self):
        r=self.client.post("/recommend/skillgap",json={"user_skills":["Python"],"target_skills":["Python","SQL"]}).json()
        self.assertEqual(r["missingSkills"],["sql"]);self.assertEqual(r["items"][0]["id"],"sql")
if __name__=="__main__":unittest.main()

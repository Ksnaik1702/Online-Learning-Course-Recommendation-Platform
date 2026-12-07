import { PrismaClient, Role, Level } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const db = new PrismaClient();
const courses = [
  {
    "title": "Practical Python Foundations",
    "description": "Learn Python programming, data structures, APIs, and automation through practical projects.",
    "level": "BEGINNER",
    "tags": [
      "python",
      "programming"
    ],
    "skills": [
      "Python",
      "Programming"
    ],
    "lessons": [
      {
        "title": "Getting started: Python building blocks",
        "order": 1,
        "durationS": 600,
        "videoUrl": "https://www.youtube.com/watch?v=rfscVS0vtbw&start=0&end=600",
        "contentMd": "PYTHON BASICS\n\nLearning goals\nBy the end, you can store values, choose a data structure, write a function, and trace a small program.\n\nValues and variables\nA variable is a name for a value. Python values have types: int for whole numbers, float for measurements, str for text, and bool for true/false. Use descriptive names such as completed_lessons instead of x. Convert input explicitly when it should be numeric: minutes = int(input(\"Minutes watched: \")).\n\nCollections\nUse a list when order matters, such as lesson titles. Use a dictionary when each value has a named key, such as learner = {\"name\": \"Riya\", \"completed\": 2}. A set stores unique values. Choose the structure that matches the question you need to answer.\n\nControl flow and functions\nAn if statement handles a decision. A for loop handles each item in a collection. Put reusable logic in a function with a clear input and return value:\n\ndef completion_rate(done, total):\n    if total == 0:\n        return 0\n    return done / total\n\nThe function handles the empty-course case, so callers do not divide by zero.\n\nPractice (about 5 minutes)\nCreate a list of three course names. Loop over it and print each name. Then write a function that accepts completed and total lesson counts and returns a percentage from 0 to 100. Try 0 of 4 and 3 of 4. Check that your results are 0 and 75."
      },
      {
        "title": "Build a course progress tracker",
        "order": 2,
        "durationS": 900,
        "contentMd": "PROJECT: COURSE PROGRESS TRACKER\n\nGoal\nBuild a small command-line report that stores progress for several courses and highlights what to study next. This combines dictionaries, lists, loops, functions, and input validation.\n\nStart with data\nUse a list of dictionaries so every course keeps its own values:\n\ncourses = [\n    {\"title\": \"Python\", \"done\": 2, \"total\": 5},\n    {\"title\": \"SQL\", \"done\": 1, \"total\": 4},\n]\n\nCalculate safely\nWrite a function progress(course) that returns done / total. If total is zero, return 0. Clamp done to the range 0..total if the data can come from a user. Format the report with an f-string: print(f\"{title}: {percent:.0%}\"). The percent format turns 0.4 into 40%.\n\nFind the next course\nLoop through courses and keep the title with the smallest progress ratio. Initialize the best ratio to a value above 1, then update it when you find a smaller ratio. This is a simple ranking algorithm: each course gets a score, and the lowest score becomes the next suggested course.\n\nTest and improve\nCheck a course at 0%, one at 40%, and one at 100%. Try an empty list and a course with total 0. Add one course from input only after converting numeric fields and handling invalid input with try/except.\n\nDeliverable\nA report showing each course percentage and one next-course suggestion. Explain why the zero-total check matters and what your ranking rule does. Optional extension: save the list to JSON with Python's json module so progress survives a restart."
      }
    ],
    "quizItems": [
      {
        "q": "Which collection is best for mapping a learner name to a completion count?",
        "options": [
          "A tuple",
          "A dictionary",
          "A set",
          "A range"
        ],
        "answerIndex": 1
      },
      {
        "q": "What should completion_rate(0, 0) return to avoid division by zero?",
        "options": [
          "0",
          "1",
          "100",
          "An exception every time"
        ],
        "answerIndex": 0
      },
      {
        "q": "Which loop naturally visits every course in a list named courses?",
        "options": [
          "while False",
          "for course in courses",
          "if course in courses",
          "def course(courses)"
        ],
        "answerIndex": 1
      },
      {
        "q": "What does the format specifier :.0% display for the value 0.4?",
        "options": [
          "0.4%",
          "4%",
          "40%",
          "400%"
        ],
        "answerIndex": 2
      },
      {
        "q": "Why convert input with int() before using it as a lesson count?",
        "options": [
          "Input is always a boolean",
          "input() returns text, while counts should be numeric",
          "It sorts the courses",
          "It makes the value private"
        ],
        "answerIndex": 1
      }
    ]
  },
  {
    "title": "Modern Web Development with React",
    "description": "Build accessible web applications with React, TypeScript, and frontend engineering patterns.",
    "level": "INTERMEDIATE",
    "tags": [
      "react",
      "typescript",
      "web"
    ],
    "skills": [
      "React",
      "TypeScript"
    ],
    "lessons": [
      {
        "title": "Getting started: components, props, and state",
        "order": 1,
        "durationS": 600,
        "videoUrl": "https://www.youtube.com/watch?v=x4rFhThSX04&start=0&end=600",
        "contentMd": "REACT FOUNDATIONS\n\nLearning goals\nYou will recognize a component, pass information through props, and use state for information that changes on screen.\n\nComponents describe interface pieces\nA React component is a JavaScript function that returns JSX. JSX looks like HTML but lets you include JavaScript expressions in braces. Keep each component focused: a CourseCard can display one course, while a CourseList maps over many courses.\n\nProps carry input\nProps are values supplied by the parent. A CourseCard might receive title and level. Treat props as read-only: when a value changes, the parent owns that update. Use stable keys when mapping: courses.map(course => <CourseCard key={course.id} course={course} />). A database ID is a better key than the array index when items can move.\n\nState represents changing UI\nUse useState for a value that changes after an interaction, such as a selected tab:\n\nconst [tab, setTab] = useState(\"Discover\");\n<button onClick={() => setTab(\"My learning\")}>My learning</button>\n\nCalling the setter asks React to render again with the new value. Do not mutate state arrays in place; create a new array with map, filter, or spread.\n\nPractice (about 5 minutes)\nSketch a CourseCard with title and level props. Add a saved boolean state and a button that toggles it. Check that a second card has independent state because each component instance owns its own state."
      },
      {
        "title": "Build a searchable course catalog",
        "order": 2,
        "durationS": 900,
        "contentMd": "PROJECT: SEARCHABLE COURSE CATALOG\n\nGoal\nBuild a small catalog that filters courses as a learner types, then show a useful empty state. This project practices controlled inputs, derived data, list keys, and accessibility.\n\nUse controlled input\nStore the search text in state and connect it to the input value. In onChange, update state from event.target.value. The input should have a visible label or aria-label so screen readers can identify it.\n\nDerive the visible list\nDo not keep a second copy of filtered courses in state. Derive it from the source list and search term:\n\nconst visible = courses.filter(course =>\n  course.title.toLowerCase().includes(query.trim().toLowerCase())\n);\n\nRender visible.map(course => <CourseCard key={course.id} course={course} />). Add level or skill checks to the same predicate with clear conditions. For a larger server catalog, send query and filter values to the API instead of downloading everything.\n\nHandle real interface states\nShow a loading message while data is being fetched, an error message if the request fails, and “No courses match” when the request succeeds with an empty result. Keep the search value when changing level filters. Debounce network requests so a request does not start for every keystroke.\n\nDeliverable\nSearch for part of a title, search for a skill, change the level, and clear the search. Verify the list and empty state. Optional extension: test the filter function with no matches and mixed letter casing."
      }
    ],
    "quizItems": [
      {
        "q": "What is the recommended source of a stable React list key?",
        "options": [
          "The current array index in every case",
          "A stable identifier such as course.id",
          "The CSS class name",
          "The visible row number"
        ],
        "answerIndex": 1
      },
      {
        "q": "What does a state setter do?",
        "options": [
          "Requests a render with updated state",
          "Changes a prop owned by the parent",
          "Writes to the database automatically",
          "Prevents the component from rendering"
        ],
        "answerIndex": 0
      },
      {
        "q": "Why derive visible courses instead of storing a duplicate filtered array in state?",
        "options": [
          "Derived values stay consistent with source data and query",
          "React cannot store arrays",
          "It automatically creates database indexes",
          "It disables rerenders"
        ],
        "answerIndex": 0
      },
      {
        "q": "What should an accessible search input provide?",
        "options": [
          "A label or accessible name",
          "A random key on each render",
          "Only a placeholder",
          "No keyboard focus"
        ],
        "answerIndex": 0
      },
      {
        "q": "When should a catalog show an empty state?",
        "options": [
          "Before any request begins",
          "After a successful search returns no matching courses",
          "Whenever the user types a character",
          "Only when the server crashes"
        ],
        "answerIndex": 1
      }
    ]
  },
  {
    "title": "Data Analytics and SQL",
    "description": "Query, analyze, and communicate insights from relational data using SQL and dashboards.",
    "level": "BEGINNER",
    "tags": [
      "sql",
      "analytics",
      "data"
    ],
    "skills": [
      "SQL",
      "Analytics"
    ],
    "lessons": [
      {
        "title": "Getting started: tables and questions",
        "order": 1,
        "durationS": 600,
        "videoUrl": "https://www.youtube.com/watch?v=HXV3zeQKqGY&start=0&end=600",
        "contentMd": "THINKING WITH DATA\n\nLearning goals\nYou will read a relational table, identify what one row represents, and turn a vague business question into a measurable one.\n\nRows, columns, and grain\nA table has rows and columns. Before counting anything, identify the grain: what does one row represent? A row might be one enrollment, one lesson event, or one learner. If a learner has many events, counting rows is not the same as counting learners. Use COUNT(DISTINCT learner_id) when the question asks for unique learners.\n\nTypes and missing values\nIDs identify entities; dates support time comparisons; numeric columns support measures; categories group records. NULL means unknown or missing, not zero. SQL comparisons with NULL require IS NULL or IS NOT NULL. Check missing values before calculating averages.\n\nAsk an answerable question\nReplace “Are learners engaged?” with a definition such as “How many distinct learners completed at least one lesson in each calendar week?” State the population, time window, event, and unit. A metric is only useful when another person can reproduce its definition.\n\nPractice (about 5 minutes)\nFor an enrollment table, write down what one row represents. Then explain the difference between COUNT(*) and COUNT(DISTINCT user_id). If the table contains two enrollments by one learner, which count answers “How many learners enrolled?”"
      },
      {
        "title": "Build a learning activity report with SQL",
        "order": 2,
        "durationS": 900,
        "contentMd": "PROJECT: COURSE ACTIVITY REPORT\n\nGoal\nUse SELECT, WHERE, GROUP BY, aggregate functions, and ORDER BY to summarize course activity.\n\nStart with the rows you need\nA basic query has a readable order:\n\nSELECT course_id, COUNT(*) AS event_count\nFROM interactions\nWHERE event = 'finish_lesson'\nGROUP BY course_id\nORDER BY event_count DESC;\n\nFROM chooses the table. WHERE filters rows before grouping. GROUP BY makes one group per course. COUNT(*) counts matching event rows. ORDER BY sorts the grouped output. Add a date condition to define a reporting period.\n\nCount people, not events\nTo count learners who completed a lesson, use COUNT(DISTINCT user_id). One learner can produce many events, so a raw event count answers a different question. To find average quiz score, use AVG(score_pct), but decide whether multiple attempts count separately or whether only each learner's latest attempt should count.\n\nCheck your result\nCompare the number of output groups with the number of courses that had activity. Test a course with no matching events; it will not appear in this query. A LEFT JOIN from courses can include zero-activity courses, with COALESCE to display zero rather than NULL.\n\nDeliverable\nProduce a table of lesson completions by course and a short sentence naming the top course in the chosen period. Explain the grain of the result and whether your count measures events or unique learners."
      }
    ],
    "quizItems": [
      {
        "q": "What does the grain of a table describe?",
        "options": [
          "The number of indexes",
          "What one row represents",
          "The order columns are displayed",
          "The database password"
        ],
        "answerIndex": 1
      },
      {
        "q": "Which expression counts unique learners?",
        "options": [
          "COUNT(*)",
          "COUNT(DISTINCT user_id)",
          "SUM(user_id)",
          "AVG(user_id)"
        ],
        "answerIndex": 1
      },
      {
        "q": "Which clause filters individual rows before grouping?",
        "options": [
          "ORDER BY",
          "GROUP BY",
          "WHERE",
          "SELECT"
        ],
        "answerIndex": 2
      },
      {
        "q": "How should SQL test whether a column is missing?",
        "options": [
          "column = NULL",
          "column IS NULL",
          "column == missing",
          "column = 0"
        ],
        "answerIndex": 1
      },
      {
        "q": "What does a LEFT JOIN preserve from the left table?",
        "options": [
          "Only rows with a match",
          "All left-table rows, including those without a match",
          "Only NULL values",
          "The right table's ordering"
        ],
        "answerIndex": 1
      }
    ]
  },
  {
    "title": "Machine Learning Essentials",
    "description": "Explore supervised learning, model evaluation, and applied machine learning in Python.",
    "level": "INTERMEDIATE",
    "tags": [
      "machine-learning",
      "python"
    ],
    "skills": [
      "Python",
      "Machine Learning"
    ],
    "lessons": [
      {
        "title": "Getting started: from question to model",
        "order": 1,
        "durationS": 600,
        "videoUrl": "https://www.youtube.com/watch?v=QoK1nNAURw4&start=0&end=600",
        "contentMd": "MACHINE LEARNING FOUNDATIONS\n\nLearning goals\nYou will distinguish a prediction task from a rule, name features and a target, and explain why evaluation must use data the model did not train on.\n\nWhat a model learns\nIn supervised learning, examples contain input features and a known target. A model finds a pattern that maps features to target values. Regression predicts a number, such as a delivery time. Classification predicts a category, such as whether a transaction is fraudulent. Unsupervised learning looks for structure when examples do not have target labels.\n\nA safe workflow\nDefine the decision the prediction will support. Choose features available at the moment that decision is made. Split examples into training and test sets. Fit preprocessing and model parameters using training data only. Evaluate once on the held-out test set. If a feature contains information that would only become available after the outcome, it leaks the answer and makes the score misleading.\n\nStart with a baseline\nA baseline is a simple reference, such as predicting the training-set average for every regression example or the most common class for classification. A more complex model is useful only if it beats a sensible baseline on an appropriate metric.\n\nPractice (about 5 minutes)\nFor predicting whether a learner will finish a course, suggest three features available at enrollment and one feature that would leak future information. Decide whether the task is regression or classification and explain why."
      },
      {
        "title": "Build and evaluate a first ML project",
        "order": 2,
        "durationS": 900,
        "contentMd": "PROJECT: PREDICT A NUMERIC OUTCOME\n\nGoal\nBuild a small regression workflow and evaluate it with mean absolute error (MAE). Use a public or classroom dataset with a numeric target, such as house sale price. Do not use a column that directly reveals the sale price.\n\nPrepare and split\nSeparate the target column from feature columns. Split into training and test sets before fitting transformations. For numeric missing values, use a training-fitted median imputer; for categories, use a most-frequent imputer and one-hot encoding. Put preprocessing and the estimator in a scikit-learn Pipeline so the same transformations are applied consistently.\n\nFit and evaluate\nA compact workflow looks like this:\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nmodel = make_pipeline(SimpleImputer(), StandardScaler(), LinearRegression())\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)\nprint(mean_absolute_error(y_test, predictions))\n\nInterpret the error\nMAE is the average absolute distance between prediction and true value, in the target's units. Compare it with a baseline that always predicts the training-target mean. Inspect large errors and check whether the test set represents the use case. Do not repeatedly tune against the test set; use validation data for model choices.\n\nDeliverable\nReport the test MAE, baseline MAE, and one limitation of your dataset. Explain how the split and pipeline reduce leakage."
      }
    ],
    "quizItems": [
      {
        "q": "In supervised learning, what is the target?",
        "options": [
          "The output value or class the model learns to predict",
          "A random seed",
          "The list of Python packages",
          "The held-out data split"
        ],
        "answerIndex": 0
      },
      {
        "q": "Why keep a test set separate from model fitting?",
        "options": [
          "To make training slower",
          "To estimate performance on unseen examples",
          "To remove all missing data automatically",
          "To increase the number of features"
        ],
        "answerIndex": 1
      },
      {
        "q": "Which example is data leakage for predicting course completion at enrollment?",
        "options": [
          "Learner's selected course category",
          "A lesson completion event recorded after enrollment",
          "Learner's stated goal at enrollment",
          "Course level"
        ],
        "answerIndex": 1
      },
      {
        "q": "What does mean absolute error measure?",
        "options": [
          "Average absolute prediction error in target units",
          "Percentage of classes predicted correctly",
          "Number of training rows",
          "The largest feature value"
        ],
        "answerIndex": 0
      },
      {
        "q": "What is a useful baseline for regression?",
        "options": [
          "Always predict the training-set target mean",
          "Fit on the test set",
          "Use the target as a feature",
          "Randomly delete test labels"
        ],
        "answerIndex": 0
      }
    ]
  }
] as const;


const courseArt: Record<string,string> = {
  "Practical Python Foundations":"/courses/python.svg",
  "Modern Web Development with React":"/courses/react.svg",
  "Data Analytics and SQL":"/courses/sql.svg",
  "Machine Learning Essentials":"/courses/ml.svg",
  "Python Data Structures and Algorithms":"/courses/algorithms.svg",
  "TypeScript for Frontend Developers":"/courses/typescript.svg",
  "SQL Joins and Business Reporting":"/courses/reporting.svg",
  "Applied Machine Learning with scikit-learn":"/courses/applied-ml.svg",
};
const extraVideos: Record<string,Record<number,string>> = {
  "Practical Python Foundations": {2:"https://www.youtube.com/watch?v=ybe6EGe_wjo"},
  "Modern Web Development with React": {2:"https://www.youtube.com/watch?v=aJP1AbZSqz8"},
  "Data Analytics and SQL": {2:"https://www.youtube.com/watch?v=HXV3zeQKqGY"},
  "Machine Learning Essentials": {2:"https://www.youtube.com/watch?v=QM0sYbEQSkM"},
};
const additionalCourses = [
 {title:"Python Data Structures and Algorithms",description:"Strengthen Python problem solving with arrays, dictionaries, stacks, queues, and practical complexity analysis.",level:"INTERMEDIATE",tags:["python","algorithms","data-structures"],skills:["Python","Algorithms"],thumb:"algorithms.svg",video1:"https://www.youtube.com/watch?v=ybe6EGe_wjo",video2:"https://www.youtube.com/watch?v=8hly31xKli0",lessons:["Choose the right data structure","Solve problems with stacks and queues"],contents:["Compare lists, tuples, dictionaries, and sets by lookup, ordering, and update needs. Trace a small example before choosing a structure. Practice counting word frequencies with a dictionary and removing duplicates with a set.","Implement a stack with append/pop and a queue with collections.deque. Trace push, pop, enqueue, and dequeue operations. Compare linear search with dictionary lookup, and explain how input size affects the work a program performs."],quizItems:[{q:"Which Python structure maps keys to values?",options:["list","dict","set","range"],answerIndex:1},{q:"Which operation removes the last item from a list stack?",options:["append","pop","sort","extend"],answerIndex:1},{q:"Why use deque for a queue?",options:["Fast removal from the left","It sorts values","It enforces unique values","It encrypts data"],answerIndex:0},{q:"What is linear search's worst-case growth?",options:["Constant","Logarithmic","Linear","Exponential"],answerIndex:2},{q:"Which structure is best for checking membership among unique values?",options:["set","float","string","range"],answerIndex:0}]},
 {title:"TypeScript for Frontend Developers",description:"Use TypeScript to model UI data, type component props, and make React code safer to change.",level:"INTERMEDIATE",tags:["typescript","react","frontend"],skills:["TypeScript","React"],thumb:"typescript.svg",video1:"https://www.youtube.com/watch?v=aJP1AbZSqz8",video2:"https://www.youtube.com/watch?v=30LWjhZzg50",lessons:["Types for everyday UI data","Typed React components and events"],contents:["Use string, number, boolean, arrays, and object types to describe data. Define a type for a course and let the compiler catch misspelled fields. Use optional properties only when the data can truly be absent.","Type a React component's props with an interface, use a union for finite states such as loading/error/success, and type event handlers through React's event types. Practice adding a new required prop and follow the compiler errors to every caller."],quizItems:[{q:"What does a union type represent?",options:["Several allowed alternatives","A runtime database","A CSS selector","A loop"],answerIndex:0},{q:"What does an optional property marker mean?",options:["The property may be absent","The property is private","The property is always null","The type is inferred as any"],answerIndex:0},{q:"Where should component props be typed?",options:["On the component input","Only in CSS","In localStorage","In an HTML comment"],answerIndex:0},{q:"Why avoid any?",options:["It disables useful type checking","It minifies code","It loads images","It creates a union"],answerIndex:0},{q:"What does the compiler help catch?",options:["Mismatched values and properties","Slow internet","User typos in all text","Video playback"],answerIndex:0}]},
 {title:"SQL Joins and Business Reporting",description:"Combine relational tables, summarize business measures, and turn query results into clear reporting insights.",level:"BEGINNER",tags:["sql","analytics","reporting"],skills:["SQL","Analytics"],thumb:"reporting.svg",video1:"https://www.youtube.com/watch?v=HXV3zeQKqGY",video2:"https://www.youtube.com/watch?v=9yeOJ0ZMUYw",lessons:["Join related tables","Aggregate and explain results"],contents:["A JOIN connects rows using a relationship such as customer_id. INNER JOIN keeps matched rows; LEFT JOIN keeps every row from the left table and fills missing right-side values with NULL. Check key uniqueness to avoid multiplying rows unexpectedly.","Use GROUP BY to create one row per category and COUNT, SUM, or AVG to summarize. WHERE filters rows before grouping; HAVING filters groups after aggregation. Build a monthly revenue report and state the date range, currency, and definition of revenue."],quizItems:[{q:"Which join keeps all rows from the left table?",options:["INNER JOIN","LEFT JOIN","CROSS JOIN","SELF JOIN"],answerIndex:1},{q:"Which clause filters grouped results?",options:["WHERE","HAVING","ORDER BY","LIMIT"],answerIndex:1},{q:"What does COUNT(*) count?",options:["Rows","Only unique text","Columns","Null values only"],answerIndex:0},{q:"Why inspect join key uniqueness?",options:["Duplicate keys can multiply result rows","It changes SQL syntax","It hides NULL values","It sorts the report"],answerIndex:0},{q:"When is GROUP BY used?",options:["To aggregate rows by category","To rename a table","To create a database","To remove columns"],answerIndex:0}]},
 {title:"Applied Machine Learning with scikit-learn",description:"Build a repeatable supervised learning workflow from clean data to evaluation and responsible model use.",level:"INTERMEDIATE",tags:["machine-learning","python","scikit-learn"],skills:["Machine Learning","Python"],thumb:"applied-ml.svg",video1:"https://www.youtube.com/watch?v=QM0sYbEQSkM",video2:"https://www.youtube.com/watch?v=7eh4d6sabA0",lessons:["Prepare a trustworthy train/test split","Train and evaluate a classifier"],contents:["Separate features from the target, inspect missing values, and split data before fitting preprocessing or models. Keep the test set untouched until final evaluation to reduce leakage. Set a random_state so a learning exercise is repeatable.","Create a scikit-learn pipeline with preprocessing and a classifier. Fit on training rows, predict held-out rows, and inspect precision, recall, and a confusion matrix. Compare a simple baseline before claiming a model is useful."],quizItems:[{q:"Why keep a test set untouched during model selection?",options:["To estimate performance on unseen data","To increase training size","To encode labels","To remove all missing values"],answerIndex:0},{q:"What is data leakage?",options:["Information from outside training improperly influencing the model","A missing import","A slow notebook","A type of plot"],answerIndex:0},{q:"Which metric is often useful when false negatives matter?",options:["Recall","File size","Training time only","R-squared always"],answerIndex:0},{q:"What does a pipeline help keep together?",options:["Preprocessing and estimator steps","Only charts","The test labels and training labels","Database credentials"],answerIndex:0},{q:"Why compare against a baseline?",options:["To see whether the model adds value","To avoid a test split","To guarantee perfect accuracy","To remove the target"],answerIndex:0}]},
].map(course=>({...course,thumbUrl:"/courses/"+course.thumb,lessons:course.lessons.map((title,i)=>({title,order:i+1,durationS:720,videoUrl:i===0?course.video1:course.video2,contentMd:course.contents[i]}))}));

async function main() {
  const password = await bcrypt.hash("Learn123!", 10);
  const admin = await db.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: { email: "admin@example.com", name: "Platform Admin", password, role: Role.ADMIN },
  });
  const teacher = await db.user.upsert({
    where: { email: "instructor@example.com" },
    update: {},
    create: { email: "instructor@example.com", name: "Avery Morgan", password, role: Role.INSTRUCTOR },
  });

  for (const course of [...courses, ...additionalCourses]) {
    let saved = await db.course.findFirst({
      where: { title: course.title },
      include: { lessons: true, quizzes: true },
    });
    if (!saved) {
      saved = await db.course.create({
        data: {
          title: course.title,
          description: course.description,
          level: course.level as Level,
          tags: [...course.tags],
          thumbUrl: courseArt[course.title] || null,
          authorId: teacher.id,
          skills: { connectOrCreate: course.skills.map(name => ({ where: { name }, create: { name } })) },
        },
        include: { lessons: true, quizzes: true },
      });
    } else {
      await db.course.update({
        where: { id: saved.id },
        data: {
          description: course.description,
          level: course.level as Level,
          tags: [...course.tags],
          thumbUrl: courseArt[course.title] || null,
          skills: { connectOrCreate: course.skills.map(name => ({ where: { name }, create: { name } })) },
        },
      });
    }

    for (const lesson of course.lessons) {
      const existing = saved.lessons.find((item: { order: number }) => item.order === lesson.order);
      const lessonData = {
        title: lesson.title,
        durationS: lesson.durationS,
        videoUrl: "videoUrl" in lesson ? lesson.videoUrl : extraVideos[course.title]?.[lesson.order] || null,
        contentMd: lesson.contentMd,
      };
      if (existing) {
        await db.lesson.update({ where: { id: existing.id }, data: lessonData });
      } else {
        await db.lesson.create({ data: { ...lessonData, courseId: saved.id, order: lesson.order } });
      }
    }

    const quiz = saved.quizzes[0];
    const quizData = { items: course.quizItems as any, passPct: 70 };
    if (quiz) {
      await db.quiz.update({ where: { id: quiz.id }, data: { ...quizData, title: "Course knowledge check" } });
    } else {
      await db.quiz.create({
        data: { courseId: saved.id, title: "Course knowledge check", ...quizData },
      });
    }
  }

  console.log(`Demo accounts seeded: admin@example.com (${admin.id}), instructor@example.com (${teacher.id})`);
}

main().finally(() => db.$disconnect());

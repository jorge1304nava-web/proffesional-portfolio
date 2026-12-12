// Express allows us to create an HTTP server and define API endpoints.
const express = require("express");
// CORS=Cross-Origin Resource Sharing
// It controls whether browsers allow frontend JavaScript to read responses from a server at a different origin.
const cors = require("cors");
// PostgreSQL connection
const pool = require("./db");
// PostgreSQL Result
//const { Result } = require("pg");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

const PORT = 3000;

//          ENDPOINTS

//////////////////////////
////      GET         ////
//////////////////////////

app.get("/api/projects", async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM projects ORDER BY id"
    );



    res.json(result.rows);
    console.log("GET PROJECTS");

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Database error"
    });

  }

});

app.get("/api/projects/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM projects WHERE id = $1",
      [id]
    );


    res.json(result.rows);
    console.log("GET PROJECTS ID", result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Database error"
    });

  }

});

app.get("/api/skills", async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM skills ORDER BY id"
    );

    console.log(result.rows[0])

    res.json(result.rows);
    console.log("GET SKILLS");

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Database error"
    });

  }

});

app.get("/api/users", async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM users ORDER BY id"
    );

    console.log(result.rows)

    res.json(result.rows);
    console.log("GET USERS");

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Database error"
    });

  }

});

//////////////////////////////////////
//               POST               //
// Generally creates a new resource //
//////////////////////////////////////

app.post("/api/projects", async (req, res) => {

  try {

    const { title, technology } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.length > 100 ||
      typeof technology !== "string" ||
      !technology.trim() ||
      technology.length > 100
    ) {
      return res.status(400).json({
        error: "Valid title and technology are required (max 100 characters)"
      });
    }

    const result = await pool.query(
      `INSERT INTO projects (title, technology)
       VALUES ($1, $2)
       RETURNING *`,
      [title.trim(), technology.trim()]
    );

    res.status(201).json(result.rows[0]);
    console.log("POST PROJECTS" , result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Database error"
    });

  }

});

app.post("/api/skills", async (req, res) => {

  try {

    const { skill, category } = req.body;

    if (
      typeof skill !== "string" ||
      !skill.trim() ||
      skill.length > 100 ||
      typeof category !== "string" ||
      !category.trim() ||
      category.length > 100
    ) {
      return res.status(400).json({
        error: "Valid title and technology are required (max 100 characters)"
      });
    }

    const result = await pool.query(
      `INSERT INTO skills (skill, category)
       VALUES ($1, $2)
       RETURNING *`,
      [skill.trim(), category.trim()]
    );

    res.status(201).json(result.rows[0]);
    console.log(result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Database error"
    });

  }

});

////////////////////////////////////
//              PUT               //
//  replaces an existing resource //
////////////////////////////////////

app.put("/api/projects/:id", async (req, res) => {

  try {

    const { id } = req.params;
    const { title, technology } = req.body;

    // Regular expression (REGEX)
    // !     - negates the result
    // /.../ - Defines regular expresion
    // ^     - Beggining of the string
    // [1-9] - 1st character must be a digit from 1 to 9
    // \d    - Any digit from 0 to 9
    // *     - Zero or more occurrences
    // $     - End of the string
    if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
      return res.status(400).json({
        error: "Invalid project ID"
      });
    }

    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.length > 100 ||
      typeof technology !== "string" ||
      !technology.trim() ||
      technology.length > 100
    ) {
      return res.status(400).json({
        error: "Valid title and technology are required"
      });
    }

    const result = await pool.query(
      `UPDATE projects
       SET title = $1, technology = $2
       WHERE id = $3
       RETURNING *`,
      [title.trim(), technology.trim(), id]
    );

    //postgreSQL could send a response with and id that is correct but doesnt exist (id = 999)
    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Project not found"
      });
    }

    res.status(200).json(result.rows[0]);
    console.log("PUT PROJECT ID", result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Database error"
    });

  }

});

app.put("/api/skills/:id", async (req, res) => {

  try {

    const { id } = req.params;
    const { skill, category } = req.body;

    if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
      return res.status(400).json({
        error: "Invalid project ID"
      });
    }

    if (
      typeof skill !== "string" ||
      !skill.trim() ||
      skill.length > 100 ||
      typeof category !== "string" ||
      !category.trim() ||
      category.length > 100
    ) {
      return res.status(400).json({
        error: "Valid title and technology are required"
      });
    }

    const result = await pool.query(
      `UPDATE skills
       SET skill = $1, category = $2
       WHERE id = $3
       RETURNING *`,
      [skill.trim(), category.trim(), id]
    );

    //postgreSQL could send a response with and id that is correct but doesnt exist (id = 999)
    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Project not found"
      });
    }

    res.status(200).json(result.rows[0]);
    console.log("PUT PROJECT ID", result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Database error"
    });

  }

});

////////////////////////////////////
//             DELETE             //
//    remove especific resource   //
////////////////////////////////////

app.delete("/api/projects/:id", async (req, res) => {

  try {

    const { id } = req.params;

    if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
      return res.status(400).json({
        error: "Invalid project ID"
      });
    }

    const result = await pool.query(
      `DELETE FROM projects
       WHERE id = $1
       RETURNING *`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Project not found"
      });
    }

    //2 TYPES OF RESPONSE
    // JSON with 2 properties (message, deleteProject)
    res.status(200).json({
      message: "Project deleted successfully",
      deletedProject: result.rows[0]
    });
    console.log("DELETE PROJECT", result.rows[0]);

    // 200 - The server returns information about the deletion
    // 204 - The operation suceeds without returning a responde body.
    //res.status(204).send();

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Database error"
    });

  }

});

// START SERVER

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
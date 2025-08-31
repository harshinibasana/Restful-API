

const express = require('express');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.json());
// In-memory data storage
const students = [];
const courses = [];
const enrollments = [];
// Generate unique IDs
const generateId = () => Math.floor(Math.random() * 1000000);

app.post('/students', (req, res) => {
    const { name, email } = req.body;
    const newStudent = { id: generateId(), name, email };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

app.get('/students', (req, res) => {
res.json(students);
    });

    app.get('/students/:id', (req, res) => {
        const student = students.find(s => s.id === parseInt(req.params.id));
        if (student) {
            res.json(student);
        } else {
            res.status(404).json({ error: 'Student not found' });
        }
    });

    app.put('/students/:id', (req, res) => {
        const student = students.find(s => s.id === parseInt(req.params.id));
        if (student) {
            student.name = req.body.name || student.name;
            student.email = req.body.email || student.email;
            res.json(student);
        } else {
            res.status(404).json({ error: 'Student not found' });
        }
    });
    app.delete('/students/:id', (req, res) => {
        const index = students.findIndex(s => s.id === parseInt(req.params.id));
        if (index !== -1) {
            students.splice(index, 1);
            res.status(204).end();
        } else {
            res.status(404).json({ error: 'Student not found' });
        }
    });

// Courses Endpoints
app.post('/courses', (req, res) => {
    const { title, description } = req.body;
    const newCourse = { id: generateId(), title, description };
    courses.push(newCourse);
    res.status(201).json(newCourse);
});
app.get('/courses', (req, res) => {
    res.json(courses);
});


app.get('/courses/:id', (req, res) => {
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if (course) {
        res.json(course);
    } else {
        res.status(404).json({ error: 'Course not found' });
    }
});
app.put('/courses/:id', (req, res) => {
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if (course) {
        course.title = req.body.title || course.title;
        course.description = req.body.description || course.description;
        res.json(course);
    } else {
        res.status(404).json({ error: 'Course not found' });
    }
});
app.delete('/courses/:id', (req, res) => {
    const index = courses.findIndex(c => c.id === parseInt(req.params.id));
    if (index !== -1) {
        courses.splice(index, 1);
        res.status(204).end();
    } else {
        res.status(404).json({ error: 'Course not found' });
    }
});
// Enrollments Endpoints
app.post('/enrollments', (req, res) => {
    const { studentId, courseId } = req.body;
    const student = students.find(s => s.id === studentId);
    const course = courses.find(c => c.id === courseId);
    if (!student || !course) {
        return res.status(404).json({ error: 'Student or Course not found' });
    }


    const newEnrollment = { id: generateId(), studentId, courseId };
    enrollments.push(newEnrollment);
    res.status(201).json(newEnrollment);
});
app.get('/students/:id/courses', (req, res) => {
    const studentId = parseInt(req.params.id);
    const enrolledCourses = enrollments
        .filter(e => e.studentId === studentId)
        .map(e => courses.find(c => c.id === e.courseId));
    res.json(enrolledCourses);
});
app.get('/courses/:id/students', (req, res) => {
    const courseId = parseInt(req.params.id);
    const enrolledStudents = enrollments
        .filter(e => e.courseId === courseId)
        .map(e => students.find(s => s.id === e.studentId));
    res.json(enrolledStudents);
});


// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});


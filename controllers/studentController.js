let students = [];

function seed() {
  if (students.length > 0) return;
  students.push(
    { id: 'STU101', name: 'John Doe', email: 'john@example.com', phone: '9876543210', department: 'CSE', semester: '3', status: 'Active' },
    { id: 'STU102', name: 'Jane Smith', email: 'jane@example.com', phone: '9876543211', department: 'ECE', semester: '5', status: 'Active' },
    { id: 'STU103', name: 'Alice Johnson', email: 'alice@example.com', phone: '9876543212', department: 'Mechanical', semester: '2', status: 'Pending' },
    { id: 'STU104', name: 'Bob Brown', email: 'bob@example.com', phone: '9876543213', department: 'Civil', semester: '4', status: 'Active' },
    { id: 'STU105', name: 'Charlie Davis', email: 'charlie@example.com', phone: '9876543214', department: 'EEE', semester: '6', status: 'Inactive' }
  );
}

seed();

exports.getAllStudents = (req, res) => {
  res.json(students);
};

exports.getStudentById = (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
};

exports.addStudent = (req, res) => {
  const { id, name, email, phone, department, semester } = req.body;
  if (!id || !id.trim()) return res.status(400).json({ error: 'Student ID is required' });
  if (!name || !name.trim()) return res.status(400).json({ error: 'Name is required' });
  if (students.some(s => s.id === id.trim()))
    return res.status(409).json({ error: 'Student ID already exists' });
  const student = {
    id: id.trim(),
    name: name.trim(),
    email: (email || '').trim(),
    phone: (phone || '').trim(),
    department: department || '',
    semester: semester || '',
    status: 'Active'
  };
  students.push(student);
  res.status(201).json(student);
};

exports.updateStudent = (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  const { name, email, phone, department, semester, status } = req.body;
  if (name !== undefined) { if (!name.trim()) return res.status(400).json({ error: 'Name is required' }); student.name = name.trim(); }
  if (email !== undefined) student.email = email.trim();
  if (phone !== undefined) student.phone = phone.trim();
  if (department !== undefined) student.department = department;
  if (semester !== undefined) student.semester = semester;
  if (status !== undefined) student.status = status;
  res.json(student);
};

exports.deleteStudent = (req, res) => {
  const index = students.findIndex(s => s.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Student not found' });
  students.splice(index, 1);
  res.json({ message: 'Student deleted' });
};

exports.resetData = (req, res) => {
  students = [];
  seed();
  res.json({ message: 'Data reset to defaults', students });
};

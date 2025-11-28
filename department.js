// pages/department.js

export default function DepartmentPage({ department, faculty }) {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>{department.name} Department</h1>
      <p><strong>About:</strong> {department.description}</p>
      <p><strong>Location:</strong> {department.location}</p>

      <h2>Faculty Members</h2>
      <ul>
        {faculty.map((member, index) => (
          <li key={index}>
            <strong>{member.name}</strong> — {member.designation}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Static Site Generation (SSG)
export async function getStaticProps() {
  const department = {
    name: "Computer Science & Engineering",
    description: "The CSE department teaches AI, ML, Web Dev, and core CS subjects.",
    location: "Block A, KL University"
  };

  const faculty = [
    { name: "Dr. Ram Kumar", designation: "Professor" },
    { name: "Ms. Anjali Singh", designation: "Assistant Professor" },
    { name: "Mr. Kiran Rao", designation: "Lecturer" }
  ];

  return {
    props: {
      department,
      faculty
    }
  };
}

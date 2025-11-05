import { useState } from "react";
import "../styles/InfoGeneral.css"; // tu peux supprimer si tu utilises Tailwind

// 🔹 Sous-composant réutilisable
function FormSection({ title, fields, data, setData, isEditing }) {
  function handleChange(e) {
    const { id, value } = e.target;
    setData((prev) => ({ ...prev, [id]: value }));
  }

  return (
    <div className="form-section border rounded-2xl p-4 my-4 shadow-md bg-white">
      <h2 className="text-xl font-bold mb-4 text-gray-800">{title}</h2>

      {isEditing ? (
        <form className="space-y-3">
          {fields.map(({ id, label, type }) => (
            <div className="flex flex-col" key={id}>
              <label htmlFor={id} className="font-medium text-gray-600 mb-1">
                {label}
              </label>
              <input
                type={type}
                id={id}
                value={data[id]}
                onChange={handleChange}
                className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400"
              />
            </div>
          ))}
        </form>
      ) : (
        <div className="space-y-2">
          {fields.map(({ id, label }) => (
            <p key={id} className="text-gray-700">
              <strong>{label}:</strong> {data[id] || "—"}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

// 🔹 Composant parent
export default function InfoGeneral() {
  // États de données
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [education, setEducation] = useState({
    schoolName: "",
    studyTitle: "",
    dateGraduated: "",
  });

  const [experience, setExperience] = useState({
    companyName: "",
    positionTitle: "",
    mainTasks: "",
    dateFrom: "",
    dateTo: "",
  });

  const [skills, setSkills] = useState({
    skill1: "",
    skill2: "",
    skill3: "",
  }); 

  // Un seul état global d’édition
  const [isEditing, setIsEditing] = useState(true);

  // Champs de chaque section
  const generalFields = [
    { id: "name", label: "Name", type: "text" },
    { id: "email", label: "Email", type: "email" },
    { id: "phone", label: "Phone", type: "tel" },
  ];

  const educationFields = [
    { id: "schoolName", label: "School Name", type: "text" },
    { id: "studyTitle", label: "Study Title", type: "text" },
    { id: "dateGraduated", label: "Date Graduated", type: "date" },
  ];

  const experienceFields = [
    { id: "companyName", label: "Company Name", type: "text" },
    { id: "positionTitle", label: "Position Title", type: "text" },
    { id: "mainTasks", label: "Main Tasks", type: "text" },
    { id: "dateFrom", label: "Date From", type: "date" },
    { id: "dateTo", label: "Date To", type: "date" },
  ];


  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-50 rounded-2xl shadow-lg">
      <FormSection
        title="General Information"
        fields={generalFields}
        data={generalInfo}
        setData={setGeneralInfo}
        isEditing={isEditing}
      />

      <FormSection
        title="Education"
        fields={educationFields}
        data={education}
        setData={setEducation}
        isEditing={isEditing}
      />

      <FormSection
        title="Experience"
        fields={experienceFields}
        data={experience}
        setData={setExperience}
        isEditing={isEditing}
      />
     

      <div className="text-center mt-6">
        <button
          onClick={() => setIsEditing(isEditing ? false : true)}

          className={`px-6 py-2 rounded-lg font-semibold text-white transition ${
            isEditing ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isEditing ? "Save All" : "Edit All"}
        </button>
      </div>
    </div>
  );
}

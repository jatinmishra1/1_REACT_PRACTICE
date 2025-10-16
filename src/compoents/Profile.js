const Profile = ({ formdata, setFormData, error, setErrors }) => {
  const { email, name, age } = formdata.profile;
  function handelSubmitChnage(e) {
    const name = e.target.name;
    const value = e.target.value;
    console.log(name, value);
    setFormData((prev) => {
      return {
        ...prev,
        profile: {
          //remeber how to mutate nested objects as
          //ealiert trying to like ...profile only but thats's give error
          ...prev.profile,
          // here this is the biggest challenge how to assign value to property
          //earlier trying to do like profile[name] whihc is incorrect
          [name]: value,
        },
      };
    });
  }
  return (
    <div className="profie-container">
      <div>
        <div className="email-profie-container">
          <label>Email : </label>
          <input
            value={email}
            type="text"
            name="email"
            onChange={(e) => {
              handelSubmitChnage(e);
            }}
          />
        </div>
        {error?.email && (
          <span className="email-profie-container-error">{error?.email}</span>
        )}
      </div>
      <div>
        <div className="name-profie-container">
          <label>Name : </label>
          <input
            value={name}
            name="name"
            type="text"
            onChange={(e) => {
              handelSubmitChnage(e);
            }}
          />
        </div>
        {error?.name && (
          <span className="email-profie-container-error">{error?.name}</span>
        )}
      </div>
      <div>
        <div className="name-profie-container">
          <label>Age : </label>
          <input
            value={age}
            type="number"
            name="age"
            onChange={(e) => {
              handelSubmitChnage(e);
            }}
          />
        </div>
        {error?.age && (
          <span className="email-profie-container-error">{error?.age}</span>
        )}
      </div>
    </div>
  );
};
export default Profile;

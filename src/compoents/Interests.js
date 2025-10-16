import { useState } from "react";
import { produce } from "immer";
const Interests = ({ formdata, setFormData, error }) => {
  const [data, setData] = useState(["coding", "sports", "cricket", "baseball"]);
  function handleCheckBoxChange(ele) {
    const isPresent = formdata.interests.includes(ele);
    const narry =
      isPresent === true
        ? formdata.interests.filter((elem) => elem != ele)
        : [...formdata.interests, ele];
    setFormData((prev) => {
      return {
        ...prev,
        interests: narry,
      };
    });
    console.log(formdata);
  }

  return (
    <div className="interests-container">
      {data.map((ele, index) => {
        return (
          <div key={index}>
            <input
              checked={formdata.interests.includes(ele)}
              onClick={() => {
                handleCheckBoxChange(ele);
              }}
              type="checkbox"
            />
            <label>{ele}</label>
          </div>
        );
      })}
      <div className="email-profie-container-error ">{error.interests}</div>
    </div>
  );
};

export default Interests;

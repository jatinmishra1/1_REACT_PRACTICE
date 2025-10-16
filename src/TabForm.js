import { useState } from "react";
import Interests from "./compoents/Interests";
import Profile from "./compoents/Profile";
import Setting from "./compoents/Setting";

const TabForm = () => {
  const [showIndex, setShowIndex] = useState(0);
  const [formdata, setFormData] = useState({
    profile: { email: "jatin", name: "mishra", age: 0 },
    interests: [],
    setting: {
      isDark: false,
    },
  });
  const [error, setError] = useState({});
  const components = [
    {
      id: 1,
      name: "profile",
      element: Profile,
      validate: () => {
        const err = {};

        if (!formdata.profile.name || formdata.profile.name.length < 2) {
          err.name = "Name is not valid";
        }

        if (!formdata.profile.email || formdata.profile.email.length < 2) {
          err.email = "Email is not valid";
        }

        if (!formdata.profile.age || formdata.profile.age <= 0) {
          err.age = "Age cannot be this low";
        }

        setError(err);

        console.log(err);
        return Object.keys(err).length > 0; // true if there are errors
      },
    },
    {
      id: 2,
      name: "interests",
      element: Interests,
      validate: () => {
        const err = {};
        if (formdata.interests.length < 1) {
          err.interests = "Select at least one interest";
        }
        setError(err);
        return Object.keys(err).length !== 0; // true = no errors, can proceed
      },
    },
    {
      id: 3,
      name: "setting",
      element: Setting,
      validate: () => {
        return false;
      },
    },
  ];
  const ActiveComponent = components[showIndex].element;

  function handeSubmitForm() {
    console.log(formdata);
  }
  function hanlePrevClick() {
    if (!components[showIndex].validate()) {
      setShowIndex(showIndex - 1);
    }
  }
  function handleNextClick() {
    if (components[showIndex].validate() === false) {
      setShowIndex(showIndex + 1);
    }
  }

  return (
    <div className="container">
      <div className="container-head">
        {components.map((ele, index) => {
          return (
            <button
              onClick={() => {
                setShowIndex(index);
              }}
              key={ele.id}
            >
              {ele.name}
            </button>
          );
        })}
      </div>
      <div className="container-body">
        {
          <ActiveComponent
            formdata={formdata}
            setFormData={setFormData}
            error={error}
            setErrors={setError}
          />
        }
      </div>
      {showIndex < components.length - 1 && (
        <button
          onClick={() => {
            handleNextClick();
          }}
        >
          NEXT
        </button>
      )}
      {showIndex > 0 && (
        <button
          onClick={() => {
            hanlePrevClick();
          }}
        >
          PREV
        </button>
      )}
      {showIndex === components.length - 1 && (
        <button
          onClick={() => {
            handeSubmitForm();
          }}
        >
          Submit
        </button>
      )}
    </div>
  );
};
export default TabForm;

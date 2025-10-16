const Setting = ({ formdata, setFormData }) => {
  const isDark = formdata.setting.isDark;
  return (
    <div className="setting-container">
      <div>
        <input
          type="radio"
          onChange={() =>
            setFormData((prev) => ({
              ...prev,
              setting: { ...prev.setting, isDark: true },
            }))
          }
          checked={isDark === true}
        />
        <label>DARK</label>
      </div>
      <div>
        <input
          type="radio"
          onChange={() =>
            setFormData((prev) => ({
              ...prev,
              setting: { ...prev.setting, isDark: false },
            }))
          }
          checked={isDark === false}
        />
        <label>Light</label>
      </div>
    </div>
  );
};
export default Setting;

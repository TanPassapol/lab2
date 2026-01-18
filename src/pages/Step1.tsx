import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/useFormStore";

const Step1 = () => {
  const navigate = useNavigate();

  const data = useFormStore(state => state.data);
  const setField = useFormStore(state => state.setField);
  const nextStep = useFormStore(state => state.nextStep);

  const isValid = data.name.trim().length > 0;

  const handleNext = () => {
    if (!isValid) return;
    nextStep();
    navigate("/form/step2");
  };

  return (
    <>
      <h2 className="mb-4 text-xl font-bold">
        Step 1: Personal Info
      </h2>

      <input
        className="w-full p-2 mb-2 border rounded"
        placeholder="Name"
        value={data.name}
        onChange={e => setField("name", e.target.value)}
      />

      {!isValid && (
        <p className="mb-2 text-sm text-red-500">
          Please enter your name
        </p>
      )}

      <button
        onClick={handleNext}
        disabled={!isValid}
        className="w-full py-2 text-white bg-blue-500 rounded  disabled:bg-gray-300"
      >
        Next
      </button>
    </>
  );
};

export default Step1;
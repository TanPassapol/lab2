import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/useFormStore";

const Step2 = () => {
  const navigate = useNavigate();

  const data = useFormStore(state => state.data);
  const setField = useFormStore(state => state.setField);
  const nextStep = useFormStore(state => state.nextStep);
  const prevStep = useFormStore(state => state.prevStep);

  const isValidEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim());

  const handleNext = () => {
    if (!isValidEmail) return;
    nextStep();
    navigate("/form/review");
  };

  return (
    <>
      <h2 className="mb-4 text-xl font-bold">
        Step 2: Contact
      </h2>

      <input
        type="email"
        className="w-full p-2 mb-2 border rounded"
        placeholder="Email"
        value={data.email}
        onChange={e => setField("email", e.target.value)}
      />

      {!isValidEmail && data.email.length > 0 && (
        <p className="mb-2 text-sm text-red-500">
          Please enter a valid email
        </p>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => {
            prevStep();
            navigate("/form/step1");
          }}
          className="flex-1 py-2 border rounded"
        >
          Back
        </button>

        <button
          disabled={!isValidEmail}
          onClick={handleNext}
          className="flex-1 py-2 text-white bg-blue-500 rounded  disabled:bg-gray-300"
        >
          Next
        </button>
      </div>
    </>
  );
};

export default Step2;
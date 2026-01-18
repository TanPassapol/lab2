import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/useFormStore";

const Review = () => {
  const navigate = useNavigate();
  const { data } = useFormStore();

  const handleSubmit = () => {
    console.log("Submitted data:", data);

    navigate("/");
  };

  return (
    <>
      <h2 className="mb-4 text-xl font-bold">Review</h2>

      <ul className="space-y-2">
        <li><b>Name:</b> {data.name}</li>
        <li><b>Email:</b> {data.email}</li>
      </ul>

      <button
        onClick={handleSubmit}
        className="w-full py-2 mt-6 text-white transition bg-green-500 rounded hover:bg-green-600"
      >
        Submit
      </button>
    </>
  );
};

export default Review;
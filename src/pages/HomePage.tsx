import { Button } from "@/components/ui/button";
import { useCallback, type FunctionComponent } from "react";
import { useNavigate } from "react-router-dom";

const HomePage: FunctionComponent = () => {
  const navigate = useNavigate();

  const handleOnClick = useCallback(() => {
    console.log("Navigating to /demo");
    navigate("/demo", { state: { from: "HomePage" } });
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h1>This is HomePage</h1>
      <Button
        onClick={handleOnClick}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Go to Demo Page
      </Button>
    </div>
  );
};

export default HomePage;
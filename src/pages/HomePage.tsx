import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";

const HomePage = () => {
  const navigate = useNavigate();
  const goActivity = () => {
    navigate("/activity");
  };
  return (
    <div>
      <Button onClick={goActivity}>Let's Build Activity</Button>
    </div>
  );
};
export default HomePage;

import { Spinner } from "../ui/spinner";

const ActivityLoading = () => {
  return (
    <div className={"fixed top-0 bg-black/50 w-full h-[calc(100dvh)]"}>
      <Spinner className="w-[150px] ml-[calc(50%-75px)] h-[150px] mt-[calc(50dvh-75px)] stroke-teal-400" />
    </div>
  );
};

export default ActivityLoading;

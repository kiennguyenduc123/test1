import FeedWrapper from "./FeedWraper";
import HeaderLearn from "./HeaderLearn";
import StickWrapper from "./StickWrapper";
import UserProgress from "./UserProgess";
import spanish from "../../assets/es.svg";

const LearnPage = () => {
  return (
    <div className="flex flex-col lg:flex-row-reverse w-full lg:px-10 px-4 gap-10 mt-4">
      {/* SIDEBAR (phải) */}
      <aside className="w-full lg:w-[280px] flex-shrink-0">
        <StickWrapper>
          <UserProgress
            activeCourse={{ title: "Spanish", imageSrc: spanish }}
            hearts={5}
            points={100}
            hasActiveSubscription={false}
          />
        </StickWrapper>
      </aside>

      {/* NỘI DUNG CHÍNH */}
      <main className="flex-1 w-full max-w-[800px]">
        <FeedWrapper>
          <HeaderLearn title="Spanish" />
          <div className="space-y-4 ">
            <div className="h-[700px] bg-blue-600 w-full" />
            <div className="h-[700px] bg-blue-600 w-full" />
            <div className="h-[700px] bg-blue-600 w-full" />
            <div className="h-[700px] bg-blue-600 w-full" />
            <div className="h-[700px] bg-blue-600 w-full" />
            <div className="h-[700px] bg-blue-600 w-full" />
          </div>
        </FeedWrapper>
      </main>
    </div>
  );
};

export default LearnPage;

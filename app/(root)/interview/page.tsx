import Agent from "@/components/Agent";
import { getCurrentUser } from "@/lib/actions/auth.action";
import { getInterviewsByUserId } from "@/lib/actions/general.action";
import InterviewCard from "@/components/InterviewCard";

const Page = async () => {
  // Fetch current user
  const user = await getCurrentUser();

  if (!user) {
    return <p>Please log in to view your interviews.</p>;
  }

  // Fetch interviews only if user ID exists
  let interviews = [];
  if (user.id) {
    interviews = await getInterviewsByUserId(user.id);
  }

  return (
    <>
      <h1>Interview Generation</h1>

      {/* Agent component for generating interviews */}
      <Agent
        userName={user.name || "Guest"}
        userId={user.id}
        profileImage={user.profileURL || ""}
        type="generate"
      />

      <h2>Your Interviews</h2>
      {interviews.length > 0 ? (
        <div className="interview-list">
          {interviews.map((interview: any) => (
            <InterviewCard key={interview.id} interview={interview} />
          ))}
        </div>
      ) : (
        <p>No interviews found.</p>
      )}
    </>
  );
};

export default Page;

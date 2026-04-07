"use client";

import SignUpModal from "@/components/sign/SignUpModal";
import { postUserVote } from "@/services/internal/voteservice";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BiDownvote,
  BiSolidDownvote,
  BiSolidUpvote,
  BiUpvote,
} from "react-icons/bi";

import { useSelector } from "react-redux";

const VoteComponent = ({ item, tabChange }) => {
  const router = useRouter();
  const user = useSelector((state) => state.authSlice.user); // ✅ check login state
  const [doVotes, setDoVotes] = useState({});
  const [dontVotes, setDontVotes] = useState({});
  const [voteCounts, setVoteCounts] = useState({}); // track upvote count
  const [showLoginModal, setShowLoginModal] = useState(false); // ✅ control modal

  // helper to map backend status → string
  const mapStatusToVoteType = (status) => {
    if (status === 1) return "Upvoted";
    if (status === 0) return "Downvoted";
    return "NoVote"; // null or 2
  };

  // initialize when item changes
  useEffect(() => {
    const initialVote = mapStatusToVoteType(item.loginUserVoteStatus);

    if (tabChange === "dosDtoList") {
      setDoVotes((prev) => ({ ...prev, [item.id]: initialVote }));
    } else {
      setDontVotes((prev) => ({ ...prev, [item.id]: initialVote }));
    }

    setVoteCounts((prev) => ({
      ...prev,
      [item.id]: item.upVote, // initialize with backend count
    }));
  }, [item, tabChange]);

  const handelVote = async (voteItem, voteType) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    const voteMap = {
      Upvoted: 1,
      Downvoted: 0,
      NoVote: 2,
    };

    const currentState = tabChange === "dosDtoList" ? doVotes : dontVotes;
    const setState = tabChange === "dosDtoList" ? setDoVotes : setDontVotes;

    // Toggle logic
    let newVoteType = voteType;
    if (currentState[voteItem.id] === voteType) {
      newVoteType = "NoVote"; // toggle off
    }

    const payload = {
      doOrDontId: voteItem.id,
      value: voteMap[newVoteType],
      isDo: tabChange === "dosDtoList",
    };

    // Local UI update
    setState((prev) => ({
      ...prev,
      [voteItem.id]: newVoteType,
    }));

    setVoteCounts((prev) => {
      let newCount = prev[voteItem.id] ?? voteItem.upVote ?? 0;
      const previousVote = currentState[voteItem.id] || "NoVote";

      if (previousVote === "Upvoted" && newVoteType !== "Upvoted") {
        newCount -= 1;
      }
      if (previousVote !== "Upvoted" && newVoteType === "Upvoted") {
        newCount += 1;
      }

      return { ...prev, [voteItem.id]: newCount };
    });

    try {
      const response = await postUserVote(payload);
      if (response) {
        router.refresh();
      }
    } catch (error) {
      console.error("Error posting vote:", error);
    }
  };

  // read correct state
  const currentVote =
    tabChange === "dosDtoList"
      ? doVotes[item.id] || "NoVote"
      : dontVotes[item.id] || "NoVote";

  const currentUpvotes = voteCounts[item.id] ?? item.upVote;

  return (
    <>
      <div className="flex items-center ml-auto border border-gray-400 rounded-full my-2 overflow-hidden select-none">
        {/* ✅ Upvote */}
        <button
          onClick={() => handelVote(item, "Upvoted")}
          className={`flex items-center space-x-1 px-3 py-1 transition-all duration-300 ease-in-out 
      ${
        currentVote === "Upvoted"
          ? "bg-green-50 scale-105"
          : "hover:bg-slate-100 hover:scale-105"
      }`}
        >
          <div
            className={`transition-transform duration-300 ease-in-out ${
              currentVote === "Upvoted"
                ? "scale-110 text-green-500 animate-bounce-once"
                : "scale-100 text-green-500"
            }`}
          >
            {currentVote === "Upvoted" ? (
              <BiSolidUpvote size={20} />
            ) : (
              <BiUpvote size={20} />
            )}
          </div>

          <span
            className={`text-xs font-medium transition-colors duration-300 ${
              currentVote === "Upvoted" ? "text-green-500" : "text-gray-600"
            }`}
          >
            Upvote {currentUpvotes}
          </span>
        </button>

        {/* ✅ Downvote */}
        <button
          onClick={() => handelVote(item, "Downvoted")}
          className={`px-3 py-1 transition-all duration-300 ease-in-out 
      ${
        currentVote === "Downvoted"
          ? "bg-red-50 scale-105"
          : "hover:bg-slate-100 hover:scale-105"
      }`}
        >
          <div
            className={`transition-transform duration-300 ease-in-out ${
              currentVote === "Downvoted"
                ? "scale-110 text-red-500 animate-bounce-once"
                : "scale-100 text-gray-500"
            }`}
          >
            {currentVote === "Downvoted" ? (
              <BiSolidDownvote size={18} />
            ) : (
              <BiDownvote size={18} />
            )}
          </div>
        </button>
      </div>

      {/* ✅ Login Modal */}
      {showLoginModal && (
        <SignUpModal onClose={() => setShowLoginModal(false)} />
      )}
    </>
  );
};

export default VoteComponent;

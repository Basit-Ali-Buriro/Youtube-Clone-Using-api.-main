import React from 'react'
import { AiFillDislike, AiFillLike } from 'react-icons/ai'

function Comments({ commentData }) {
  if (!commentData || commentData.length === 0)
    return <div className="text-gray-500 text-sm md:text-base">No comments available.</div>;

  return (
    <div className="mt-4 md:mt-6">
      {commentData.map((comment, index) => {
        const snippet = comment.snippet.topLevelComment.snippet;
        const text = snippet.textDisplay;
        const shortText = text.length > 100 ? text.slice(0, 100) + '...' : text;

        return (
          <div
            className="flex items-start gap-2 md:gap-5 my-3 md:my-5 w-full justify-between"
            key={index}
          >
            <div className="flex gap-2 md:gap-4 flex-1">
              <img
                src={snippet.authorProfileImageUrl}
                alt="user"
                className="h-8 w-8 md:h-10 md:w-10 rounded-full object-cover flex-shrink-0"
              />
              <div className="max-w-full text-xs md:text-sm text-gray-800">
                <p className="font-medium">{snippet.authorDisplayName}</p>
                <p className="break-words">{shortText}</p>
              </div>
            </div>
            <div className="flex items-center text-base md:text-lg gap-1 md:gap-2 text-gray-600 cursor-pointer flex-shrink-0">
              <AiFillLike className="hover:text-blue-600" />
              <AiFillDislike className="hover:text-red-600" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Comments;

const FeedWrapper = ({ children }) => {
  return (
    <div className="flex flex-col flex-1 w-full bg-white rounded-xl p-4 relative top-0 pb-10 shadow-sm border border-gray-100">
      {children}
    </div>
  );
};

export default FeedWrapper;

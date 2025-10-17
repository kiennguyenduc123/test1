const StickWrapper = ({ children }) => {
  return (
    <div className="sticky top-6 flex flex-col items-end">
      <div className="w-full flex justify-end">{children}</div>
    </div>
  );
};

export default StickWrapper;

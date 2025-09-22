const Contenedor = ({ className, children }) => {
  return (
    <div className={`bg-gradient-to-br from-green-900/80 to-green-800/80 p-6 border-2 border-green-600 shadow-2xl flex flex-wrap justify-evenly gap-6 ${className || ''}`}>
      {children}
    </div>
  );
};

export default Contenedor;
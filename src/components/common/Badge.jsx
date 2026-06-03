const Badge = ({ children, color = 'indigo' }) => {
  const colors = {
    indigo: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
    purple: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
    cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    green: 'bg-green-500/10 text-green-300 border-green-500/30',
    orange: 'bg-orange-500/10 text-orange-300 border-orange-500/30',
  };
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border mono ${colors[color] || colors.indigo}`}>
      {children}
    </span>
  );
};

export default Badge;

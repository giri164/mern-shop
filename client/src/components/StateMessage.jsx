export default function StateMessage({
  icon: Icon,
  iconClassName,
  title,
  action,
}) {
  return (
    <div className="grid justify-items-center gap-5 py-20">
      <Icon className={iconClassName} />
      <h2>{title}</h2>
      {action}
    </div>
  );
}

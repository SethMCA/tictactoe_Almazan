type SquareProps = {
  value: string | null;
  onSquareClick: () => void;
};

export default function Square({ value, onSquareClick }: SquareProps) {

  const classes = `square ${value === "X" ? "x" : value === "O" ? "o" : ""}`;

  return (
    <button className={classes} onClick={onSquareClick}>
      {value}
    </button>
  );
}

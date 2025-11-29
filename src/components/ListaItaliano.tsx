import { useState } from "react";

import { useAppDispatch, useAppSelector } from "../state/hooks";
import { incrementRight, incrementWrong } from "../state/scoreSlice";

function ListaItaliano() {
  const nomi_italiani = ["acqua", "cane", "verde", "luce"];
  const [selected_index, setSelected_index] = useState<number>(0);
  const rightIndex = useAppSelector(
    (state) => state.scoreSliceReducer.currentWordIndex
  );
  const dispatch = useAppDispatch();
  const nomi_italiani_display = nomi_italiani.map((item, idx) => (
    <li
      key={idx}
      className={"list-group-item" + (selected_index === idx ? " active" : "")}
      onClick={() => {
        setSelected_index(idx);
        if (idx === rightIndex) {
          dispatch(incrementRight());
        } else {
          dispatch(incrementWrong());
        }
      }}
    >
      {item}
    </li>
  ));

  return <ul className="list-group">{nomi_italiani_display}</ul>;
}

export default ListaItaliano;

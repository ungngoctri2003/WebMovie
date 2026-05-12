import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import { useSelector, useDispatch } from "react-redux";
import ReactPlayer from "react-player/lazy";
import { CLOSE_MODAL_TRAILER } from "../../redux/Types/ModalType";

export default function ModalTrailer() {
  const dispatch = useDispatch();
  const { changeActive, phim } = useSelector((state) => state.ModalReducer);

  const handleClose = () => {
    dispatch({
      type: CLOSE_MODAL_TRAILER,
    });
  };

  return (
    <Dialog
      open={!!changeActive}
      onClose={handleClose}
      maxWidth="md"
      PaperProps={{ sx: { width: "100%", maxWidth: "700px" } }}
    >
      <DialogTitle>{`TRAILER ${phim?.tenPhim ?? ""}`}</DialogTitle>
      <DialogContent sx={{ pt: 0 }}>
        <ReactPlayer
          controls
          stopOnUnmount={false}
          pip
          width="100%"
          height="300px"
          url={phim?.trailer}
        />
      </DialogContent>
    </Dialog>
  );
}

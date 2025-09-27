'use client'
import * as React from "react";
import { Dialog } from "radix-ui";
import { Button } from "@/libs/Button";
// import { Cross2Icon } from "@radix-ui/react-icons";

type DialogProps = {
  title: React.ReactNode | null;
  desc: React.ReactNode | null;
  content: React.ReactNode | null;
  footer: React.ReactNode | null;
  closable: boolean;
  closeIcon: React.ReactNode;
  open: boolean;
  setOpen: () => void
  triggerBtn: {
    isShow: boolean;
    label: string
  }
  
};

const BaseDialog: React.FC<DialogProps> = (props) => {
    const { closable = false, triggerBtn = {isShow: true, label: "Open"}, open, setOpen } = props;
    return (
      <Dialog.Root open={open}>
        {triggerBtn.isShow && (
          <Dialog.Trigger asChild>
            <Button onClick={() => setOpen()}>{triggerBtn.label}</Button>
          </Dialog.Trigger>
        )}
        <Dialog.Portal>
          <Dialog.Overlay className="DialogOverlay" />
          <Dialog.Content className="DialogContent">
            <Dialog.Title className="DialogTitle">{props.title}</Dialog.Title>
            <Dialog.Description className="DialogDescription">
              {props.desc}
            </Dialog.Description>
            {props.content}
            {props.footer}
            {closable && <Dialog.Close asChild>{props.closeIcon}</Dialog.Close>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    );
}

export default BaseDialog;

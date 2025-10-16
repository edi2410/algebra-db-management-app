import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog.jsx";
import { toast } from "sonner";

export default function DeleteDialog({
  triggerText = "Delete",
  onConfirm,
  title = "Are you absolutely sure?",
  description = "This action cannot be undone.",
  triggerClassName = "!bg-red-700 !text-white !px-3 !py-1 !rounded !hover:bg-red-800",
}) {
  const handleConfirm = async () => {
    try {
      await onConfirm();
      toast.success("Action completed successfully!", {
        className: "!bg-green-600 !text-white !shadow-lg ",
      });
    } catch (err) {
      toast.error("Something went wrong!", {
        className: "!bg-red-600 !text-white !shadow-lg",
      });
      console.error(err);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger className={triggerClassName}>
        {triggerText}
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel className="px-4 py-2 rounded border border-gray-300">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            {triggerText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

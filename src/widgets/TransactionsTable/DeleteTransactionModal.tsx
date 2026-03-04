import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material'
import { useDeleteTransaction } from '@/entities/Transaction'

interface DeleteTransactionModalProps {
  transactionId: string | null
  open: boolean
  onClose: () => void
}

export const DeleteTransactionModal = ({
  transactionId,
  open,
  onClose,
}: DeleteTransactionModalProps) => {
  const { mutate: deleteTransaction, isPending } = useDeleteTransaction()

  const handleDelete = () => {
    if (!transactionId) return

    deleteTransaction(transactionId, {
      onSuccess: () => {
        onClose()
      },
    })
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Удалить транзакцию?</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Это действие нельзя отменить. Транзакция будет удалена безвозвратно.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isPending}>
          Отмена
        </Button>
        <Button
          onClick={handleDelete}
          color="error"
          variant="contained"
          disabled={isPending}
        >
          Удалить
        </Button>
      </DialogActions>
    </Dialog>
  )
}

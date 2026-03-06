import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material'

interface DeleteLimitDialogProps {
  open: boolean
  limitName: string | null
  onClose: () => void
  onConfirm: () => void
  isDeleting?: boolean
}

export const DeleteLimitDialog = ({
  open,
  limitName,
  onClose,
  onConfirm,
  isDeleting = false,
}: DeleteLimitDialogProps) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="delete-limit-dialog-title"
      aria-describedby="delete-limit-dialog-description"
    >
      <DialogTitle id="delete-limit-dialog-title">
        Удалить лимит?
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="delete-limit-dialog-description">
          Вы уверены, что хотите удалить лимит{' '}
          {limitName ? `"${limitName}"` : 'без названия'}?
          Это действие нельзя будет отменить.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isDeleting}>
          Отмена
        </Button>
        <Button onClick={onConfirm} color="error" variant="contained" disabled={isDeleting} autoFocus>
          Удалить
        </Button>
      </DialogActions>
    </Dialog>
  )
}

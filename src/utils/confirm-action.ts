import Swal from 'sweetalert2';

export async function confirmAction(title: string, text: string): Promise<boolean> {
  const result = await Swal.fire({
    title,
    text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sim',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#005aab',
    reverseButtons: true,
  });

  return result.isConfirmed;
}

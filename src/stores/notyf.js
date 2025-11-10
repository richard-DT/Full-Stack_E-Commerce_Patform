import { Notyf } from 'notyf'
import 'notyf/notyf.min.css'

export const notyf = new Notyf({
  duration: 2000,
  position: {
    x: 'center',
    y: 'bottom'
  },
  types: [
    {
      type: 'success',
      background: '#28a745',
      icon: {
        className: 'bi bi-check-circle-fill',
        tagName: 'i',
      },
    },
    {
      type: 'error',
      background: '#dc3545',
      icon: {
        className: 'bi bi-x-circle-fill',
        tagName: 'i',
      },
    },
  ],
})

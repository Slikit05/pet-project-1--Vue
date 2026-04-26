import { ref } from 'vue'

export function useDragAndDrop(onMove) {
  const draggedIndex = ref(null)
  const draggedOverIndex = ref(null)

  const handleDragStart = (event, index) => {
    draggedIndex.value = index
    event.target.classList.add('dragging')
    event.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (event, index) => {
    event.preventDefault()
    draggedOverIndex.value = index
    event.dataTransfer.dropEffect = 'move'
  }

  const handleDragLeave = () => {
    draggedOverIndex.value = null
  }

  const handleDrop = (event, dropIndex) => {
    event.preventDefault()
    
    if (draggedIndex.value !== null && draggedIndex.value !== dropIndex) {
      onMove(draggedIndex.value, dropIndex)
    }
    
    draggedIndex.value = null
    draggedOverIndex.value = null
  }

  const handleDragEnd = (event) => {
    event.target.classList.remove('dragging')
    draggedIndex.value = null
    draggedOverIndex.value = null
  }

  return {
    draggedIndex,
    draggedOverIndex,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleDragEnd
  }
}

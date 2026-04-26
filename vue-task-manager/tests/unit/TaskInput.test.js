import { describe, it, expect, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import TaskInput from '../../src/components/TaskInput.vue'

describe('TaskInput', () => {
  let pinia

  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('renders correctly', () => {
    const wrapper = mount(TaskInput)
    expect(wrapper.find('.task-input').exists()).toBe(true)
    expect(wrapper.find('.add-btn').exists()).toBe(true)
  })

  it('shows error when submitting empty task', async () => {
    const wrapper = mount(TaskInput)
    const form = wrapper.find('form')
    
    await form.trigger('submit.prevent')
    await flushPromises()
    
    expect(wrapper.find('.error-message').exists()).toBe(true)
    expect(wrapper.text()).toContain('Введите название задачи')
  })

  it('emits add-task event with valid data', async () => {
    const wrapper = mount(TaskInput)
    const input = wrapper.find('.task-input')
    
    await input.setValue('Новая задача')
    await wrapper.find('form').trigger('submit.prevent')
    await flushPromises()
    
    expect(wrapper.emitted('add-task')).toBeTruthy()
    expect(wrapper.emitted('add-task')[0]).toEqual([{
      text: 'Новая задача',
      priority: 'medium',
      category: 'general',
      tags: []
    }])
  })

  it('clears input after successful submission', async () => {
    const wrapper = mount(TaskInput)
    const input = wrapper.find('.task-input')
    
    await input.setValue('Тестовая задача')
    await wrapper.find('form').trigger('submit.prevent')
    await flushPromises()
    
    expect(input.element.value).toBe('')
  })

  it('validates maximum length', async () => {
    const wrapper = mount(TaskInput)
    const input = wrapper.find('.task-input')
    const longText = 'a'.repeat(101)
    
    await input.setValue(longText)
    await wrapper.find('form').trigger('submit.prevent')
    await flushPromises()
    
    expect(wrapper.find('.error-message').exists()).toBe(true)
    expect(wrapper.text()).toContain('100 символов')
  })
})

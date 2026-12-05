"use client"
import React from 'react'
import { SlotProvider } from './SlotContext'
import ThemeProvider from './ThemeContext'


const Providers = ({ children }) => {
  return (
    <SlotProvider>
        <ThemeProvider>
        {children}
        </ThemeProvider>
    </SlotProvider>
  )
}

export default Providers
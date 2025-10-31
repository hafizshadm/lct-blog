import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import {schema} from './schemaTypes'
import {codeInput} from '@sanity/code-input'
import {visionTool} from '@sanity/vision'
 
export default defineConfig({
  name: 'default',
  title: 'Line Counter',
 
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "ud7qxalu",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
 
  plugins: [
    deskTool(),
    codeInput(),
    visionTool(),
  ],
 
  schema,
})
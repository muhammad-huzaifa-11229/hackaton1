# Data Model: ROS 2 - The Robotic Nervous System

## Content Structure

### Module Entity
- **name**: Module title (string)
- **description**: Brief overview of the module (string)
- **chapters**: Array of chapter references
- **navigation_order**: Integer for ordering in sidebar

### Chapter Entity
- **id**: Unique identifier for the chapter (string)
- **title**: Chapter title (string)
- **content**: Markdown content (string)
- **module_id**: Reference to parent module (string)
- **navigation_order**: Integer for ordering within module
- **prerequisites**: Array of prerequisite concepts (strings)
- **learning_objectives**: Array of learning objectives (strings)

### Navigation Entity
- **label**: Display name in navigation (string)
- **to**: Route/path to content (string)
- **sidebar_position**: Integer for ordering in sidebar
- **collapsible**: Boolean to allow expanding/collapsing
- **collapsed**: Boolean for default state

## Content Relationships

### Module-Chapter Relationship
- One module contains multiple chapters
- Each chapter belongs to exactly one module
- Chapters are ordered within the module

### Navigation Hierarchy
- Module appears as top-level item in sidebar
- Chapters appear as sub-items under their module
- Navigation reflects the learning progression

## Content Validation Rules

### Chapter Content Requirements
- Each chapter must have a title
- Each chapter must have content (minimum 500 words for educational value)
- Each chapter must include learning objectives
- Each chapter must be linked to a module

### Navigation Requirements
- Each module must have a navigation position
- Each chapter must have a navigation position within its module
- Navigation paths must be valid Docusaurus routes

## State Transitions

### Content States
- **Draft**: Content is being written
- **Reviewed**: Content has been reviewed by subject matter expert
- **Published**: Content is ready for public consumption
- **Archived**: Content is no longer maintained

### State Transition Rules
- Draft → Reviewed (requires peer review)
- Reviewed → Published (requires final approval)
- Published → Archived (requires deprecation notice)
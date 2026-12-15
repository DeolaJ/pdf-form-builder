# PDF Builder Development Documentation

## Introduction

This document explains the state shape and main sections of the PDF Form Builder.

<!-- Code Structure Section -->

## Code structure

The main project folder is `src`; Next.js App Router entry files live in `app/`

### Routing

The app is a single page. `app/page.jsx` loads `src/components/client-root.jsx` on the client only, which creates the Redux store and renders `src/components/app.jsx`.

### Props Validation

All props are validated in each component using the `prop-types` package.

### Styles

There are no **CSS stylesheets**. All styles are handled by the `@emotion/react` and `@emotion/styled` packages (CSS-in-JS).

### App entry

The store is created in `src/store.js` with the **Persisted state** and provided to the app in `src/components/client-root.jsx`.

One thing to note is the **Persisted state** which is gotten from localStorage. We retrieve the app state stored in localStorage using the `loadInfo` function which is declared in `src/localStorage.js`.

We also update the app state in localStorage using the `saveInfo` function which is declared in `src/localStorage.js` also. However, to ensure that the store is only saved once in a second, we throttle this action.

### Combined Reducer

The main reducer used for the application is `combinedReducer` which is declared in `src/combinedReducer`.

One thing to note is that we ensure the **element and design** reducers are undoable, while the others aren't with a `undoable` function. This enables the end user to undo or redo field/pdf specific actions.
The field reducer is not undoable to keep user input outside the persisted state, and quickly reset to previous changes. Only saving the field options adds to the state.

### Reducers

The application reducers are divided into 6:

- #### Design (Undoable)

  This contains the reducer which controls the state of the design tab (Control Sidebar) of the PDF builder.

- #### Element (Undoable)

  This contains the reducer which controls the state of the element tab (Control Sidebar), and the PDF fields display of the PDF builder.

- #### Field

  This contains the reducer which controls the state of the Edit Field settings (Field Sidebar).

- #### Header

  This contains the reducer which controls the state of the Sticky Top Menu - Preview, Undo, Redo, Download PDF & Use as online Form actions.

- #### Sidebar

  This contains the reducer which controls the state of the PDF sidebars as a whole - Open, close and corresponding tabs

- #### Undoable

  This contains a higher order reducer wrapper to make either of the top reducers undoable/redoable

### Actions

This contains all the pdf project actions and action creators.

### PDF Library

This contains the Fields properties and utility functions

### Components

#### Redux Entry points

`src/components/connect-design.jsx` connects the Design tab to the Design reducer and state

`src/components/connect-element.jsx` connects the Element tab to the Element reducer and state

`src/components/connect-header.jsx` connects the Sticky Top menu to the Header reducer and state

`src/components/connect-pdfview.jsx` connects the Sidebars and the PDF View to the Sidebar, element and field reducers and state

#### Main Application

The main app (App component) entry point is `src/components/app.jsx`. This contains all Global styles, and the main Components:

- ##### Nav

  This is the Page navigation bar component which contains our Logo

- ##### Sticky Header

  This is the Sticky Top menu component

- ##### PDFView

  This is the main PDF Control & View component

#### Partials

The PDF partials contain some utility components that can be reused for convenience. They are contained in the `src/components/partials` folder.

#### Layout

The main PDF builder components are contained in the `src/components/layouts` folder.

#### Fields

The Form field components are contained in the `src/components/fields` folder.

#### Design

The Design option components are currently in the `src/components/partials/design-options` folder

- `pdfDesign` is the state property that handles the PDF design properties. It contains different `designProp` keys which hold the `designValue`. Changes to the `pdfDesign` property are only made through the `setDesignOptions` function (in Actions) which takes both the `designProp` and `designValue` as arguments.

- **DesignField**: `src/components/partials/design-options/design-field` is the wrapper for the design options and passes the `designProps`, `designValue` and the `setDesignOptions` function to the actual Design Partial Component

- **ColorPicker**: `src/components/partials/design-options/color-picker` is the design partial for the Color picker component, which uses the Chrome Picker from `react-color`

- **Dropdown**: `src/components/partials/design-options/dropdown` is the design partial for the Dropdown component

- **OptionRow**: `src/components/partials/design-options/option-row` is the design partial for the Row Option Select component. You can only select one option in the row.

- **Toggle**: `src/components/partials/design-options/toggle` is the design partial for the Toggle component. This lets people toggle a switch to activate or deactivate a boolean `designValue`.

- **RangeSlider**: `src/components/partials/design-options/slider` is the design partial for the Range Slider component. This lets people increase or reduce designValues that are integers

Note: Every design partial has a debounce of 1 second so users do not update the state unnecessarily

#### Control Element

The Control Options components are currently in the `src/components/partials/control-options/` folder

- `pageElement` is the state property that handles the PDF fields' control properties. It contains an `elements` key which hold the `controlProp` of each field by their `internal_id`, and an `elementIds` key which holds an array of the order of the fields based on their `internal_id`. We use this elementIds array to reorder fields. This ordering of the fields is done in `src/components/layout/pdf-page`.

- Changes to `pageElements` are only made through the `doEditActiveControl` function (in Actions) which takes the `controlProp`, `controlValue`, and an optional `index` as arguments. This `doEditActiveControl` function is aliased as `setControlOption` in the field options.

- **ControlField**: `src/components/partials/control-options/control-field` is the wrapper for the control options and passes the `controlProp`, `controlValue` and the `setControlOption` function to the actual Control Partial Component

- **InputOption**: `src/components/partials/control-options/input-option` is the control partial for the Input component. This component handles`controlValue` which is a text or integer. There is validation for the maximum and minimum allowed values.

- **DropdownOption**: `src/components/partials/control-options/dropdown-option` is the control partial for the Dropdown component, which lets you select one option from a list to set as the `controlValue`.

- **ListOption**: `src/components/partials/control-options/list-option` is the control partial for the List Option Select component. This handles `controlProp` arrays items each with a `controlValue` which needs to be updated. It handles the sub array options through a **ListOptionComponent** in `src/components/partials/control-options/list-option-component`

- **ToggleOption**: `src/components/partials/control-options/toggle-option` is the control partial for the ToggleOption component. This lets people toggle a switch to activate or deactivate a boolean `controlValue`.

- **GroupOption**: `src/components/partials/control-options/group-option` is the control partial for the Group Option component. This lets you change multiple `controlValue` values as a group of an index. For example, an image choice's link and label.

Note: Every control partial has a debounce of 1 second so users do not update the state unnecessarily

#### Edit Field Options

All Edit Field options are contained in `src/components/field-options/`.

The Field Sidebar is triggered using the field's control which supplies its `ctrl.type`. This `ctrl.type` helps to decide which Field Option component is opened.

### PDF Processes

#### Undo/Redo Actions

The UndoReducer is a wrapper for some reducers. This reducer ensures that we store the state in 3 forms: Past, Present, Future. If localStorage is present, these 3 states are stored and persisted in localStorage. To avoid the localStorage being maxed out, the limit on the past array is 50 items.

- Past: This is an array of all past states and is a stack data structure
- Present: This represents a copy of the current undo reducer state
- Future: This is an array of all future states and is a reversed stack data structure

When the undo button is clicked, the last state in the Past array is popped to the Present, and the present state is unshifted to the Future array.

When the redo button is clicked, the first element in the Future array is shifted to the Present, and the Present value is pushed to the Past array.

If the past array is empty, the undo button is disabled. When the future array is empty, the redo button is disabled.

#### Sidebars

When a sidebar is opened, the other automatically closes. There is also a `cancelFieldEdit` (in Actions) function that resets any field editing being done when the Edit sidebar is closed (with or without warning)

#### Editing PDF Design

- The Design Partial is initialised with the `designValue`, then a local state property is created for the `controlValue`.

- This local state property is updated in real time during interactions on the Client side, but the `pdfDesign` Global state property is only updated when the user has stopped making changes to the local state property after 1 second and the previous Global State `designValue` is not the same as the current local state property.

- The update is carried out by the `CHANGE_DESIGN_OPTION` type and `setDesignOption` action creator function through direct replacement

#### Creating Fields

This is handled by the `@hello-pangea/dnd` library.

A field can be added through two methods:

##### Drag and Drop

- A `DragAndDrop` context is created around the PDF View component. So when an element is dragged from the Element's Tab, there are 3 destinations: PDF Page, Element's tab again and outside both. This is so because both the Element tab and PDF Page are `Droppable`. The Elements and Fields are `Draggable`.

- When this element is dropped on the PDF Page, a few things happen:
  - The control type of the field is used to create a the default control object through `createControlForType` function
  - The control object is processed through the `doProcessNewControl` (in Actions) function
  - The function first creates an `internal_id` for the field through the `doAssignControlIdentifiers` function
  - `doAssignControlIdentifiers` calls a `doCreateIdentifier` function which creates a unique identifier for the control object
  - After the `internal_id` has been created, The reducer function properly places the new field at the index that it was dropped in the `Droppable`.

This works for all regular fields. However for the table field, we also create table_props for all the column_types when a new field is created

When a field is created by dragging, we consider two possibilities:

- Adding field to the canvas goes through the normal process above
- Adding field to an `add_row` field. For this, we call the `doProcessNewRowControl` which adds the row sub field

##### Clicked Element

When an element is clicked, we create the control for that element and process it using `doProcessNewControl` but this field is placed at the bottom of the Field's List. Then we dispatch `scrollToField` to ensure the field is scrolled to at the bottom.

This new value from `scrollToField` triggers `scrollIntoView` function in `pdf-page-fields.jsx`

#### Reordering Fields

Fields are reordered by editing the order of the `elementIds` array property of the `pageElement` Global state property. The results array of `@hello-pangea/dnd` helps to place the element correctly.

##### Regular Reordering

If the field is moved around in the Fields List canvas (excluding rows), this is done through the `doReorderPageElements` (in Actions) function which basically removes the `internal_id` of the Field from the `elementIds` array and places it in the desired index.

##### Reordering involving Rows

If the field is a row sub field, we consider 4 possibilities:

- Moving the sub field from the Fields List canvas to a Row Field: To accomplish this, we call the `doReorderFieldToRow` action creator.

- Moving the sub field from the Row field to the Fields List canvas: To accomplish this, we call the `doReorderRowToField` action creator.

- Reordering inside a Row Field: This involves moving a sub field around in the row field. To accomplish this, we call the `doReorderRow` action creator.

- Moving the sub field from one Row field to another Row Field: To accomplish this, we call the `doMoveToRow` action creator.

All these possibilities are caught in the `rowActions` method of PDFView in `pdf-view.jsx`.

#### Deleting Fields

This is done by deleting the particular `internal_id` from the `elementIds` array of the `pageElements` Global state property, and also deleting it's control property and key in the `elements` object of `pageElements`. This is done by the `doDeleteElement` (in Actions) function.

#### Duplicating Fields

First, the new control property is passed from the previous field. Then a new `internal_id` is created using the `doAssignControlIdentifiers` function, and the new field is added to the `pageElements` Global state property in `elements` and `elementIds`. This is done by the `doDuplicateElement` (in Actions) function.

#### Editing Design Options

All Page Field and Page styles are generated in `src/components/layout/pdf-page-fields.jsx` by **setPDFStyles** and **setPDFPageStyles**.

All PDF Field and Page Styles are generated in `src/components/layout/pdf-render-download.jsx` by **setPDFStyles** and **setPDFPageStyles** and **pdfFieldConstants**. This is the file that is served to the PDF Renderer in `src/components/layout/pdf-actions.jsx`.

To make development changes to design options and methodologies for fields:

- First navigate to actual field/page file, locate the **page field/page style** and **pdf field/page style** that need to be updated.

- Then navigate to `src/lib/pdf-field-constants.js` to edit the PDF Field styles,`src/components/partials/page-field-design/common.js` to edit the Page Field Styled components, or `src/components/layout/pdf-page-fields.jsx` for Page Field Components.

Test all in the browser for each Control Sidebar tab and previewed PDF.

Note that when the Elements tab (in the Control sidebar) is active, Page fields do not get styled and are bare. So all style props in `src/components/partials/page-field-design/common.js` will be undefined.

#### Editing Field Sidebar

When the field sidebar is open by clicking on any edit button of a field, we store that control in the state as `activeControl` and `previousControl`. We also set `editingField` to true.

If the field is in an 'add_row' field, we set the internal_id of this field also into `rowInternalId`, we set the index of the row subfield into `controlIndex`, and finally set isRow to `true`.

We use `editingField` and `activeControl` to set a temporary state on the PDF View for that particular field. So that it gives immediate feedback when changes to any of the field properties are made.

To reset these temporary changes (clicking on the reset button), all we do is replace the `activeControl` with `previousControl` which is the default.

**Note**: All changes on the Field Sidebar are not saved or stored in the Undo Reducers till you click on the **Save button**.

##### Editing Regular Field Controls

This is simply done by setting the property value. If the property is an object or array, we pass an index value to identify the property.

##### Editing Table Field Control

- If the `columns` prop is increased, we create a corresponding table prop, then add this field to `column_types`, add the width to `column_widths` as 0, add the default column title to `column_headers`.

- If the `columns` prop is reduced, we delete the type from `column_types`, delete the width from `column_widths`, delete the column title from `column_headers` by using the index of the column.

##### Editing Matrix Table Field Control

- If the `column_headers` prop is updated, we set the `columns` count
- If the `row_headers` prop is updated, we set the `rows` count.

### Hacks

- `@hello-pangea/dnd` misbehaves when the `add_row` field is added. Add Row fields are droppables and we are nesting them in another droppable (The Field's list). To workaround this, we reset the field list using `doResetFieldList` which generates a new key for the Fields List and solves the problem. This reset is done in `field-list-reset.jsx`.

- To ensure that there is no lag while closing the Field Sidebar, we delay the action of updating page elements in `doUpdatePageElementField`.

- To ensure that the Field Sidebar is always fresh, we cancel the field editing whenever `setActiveSidebar` is called (excluding when the field sidebar is opened).

- To ensure the updated preview url for the Final Rendered PDF is fresh, we call it using a setTimeout in `pdf-actions.jsx`

- For some reason, `emotion` was throwing errors in the `error-boundary` component, so we used inline styles.

- There were a lot of Google Fonts that were not supported in `react-pdf`, so we tested them and removed them in the `doSetGoogleFonts` action creator. This is why we were very explicit.

- To ensure that there is no overflow vertically on the PDF Builder, we use a `useEffect` to ensure that the height of the PDF Preview is always calculated in `pdf-page.jsx`.

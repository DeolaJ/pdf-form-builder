import React, { PureComponent } from "react";
import styled from "@emotion/styled";
import { DragDropContext } from "@hello-pangea/dnd";
import PropTypes from "prop-types";
import ControlSidebar from "./control-sidebar";
import PDFPage from "./pdf-page";
import FieldSidebar from "./connect-layouts/connect-field-sidebar";
import { createControlForType, canEnterRow } from "../../lib/element-lib";
// import FieldLoader from '../partials/field-loader';
import ErrorBoundary from "./connect-layouts/connect-error-boundary";

const PDFViewWrapper = styled.div`
	transition: margin-left 500ms ease-in, margin-right 500ms ease-in;
	overflow: hidden;
	padding: 4.5rem 0 0;
	background-color: #e5e5e5;

	> div {
		display: inline-block;
		float: left;
	}
`;

const PDFViewPlaceholder = styled.div`
	align-items: center;
	justify-content: center;
	height: 95vh;
	padding: 1.5rem;
	margin-top: -5rem;

	p {
		margin: 0;
		color: #252525;
		line-height: 1.5;
		font-size: 1.25rem;
	}

	&.placeholder {
		display: flex;
	}
`;

class PDFView extends PureComponent {
	createClickedNewElement = (control) => {
		// Creates a PDF field when the element is clicked
		const {
			doProcessNewControl,
			pageElements: { identifiers },
		} = this.props;
		doProcessNewControl(control, identifiers, {}, true);
	};

	createNewElement = (result) => {
		// Creates a PDF field when the element is dragged
		const {
			doProcessNewControl,
			pageElements: { identifiers },
		} = this.props;
		const control = createControlForType(result.draggableId);
		doProcessNewControl(control, identifiers, result);
	};

	editFieldControl = async (control) => {
		// Sets the active Field control that's being edited and opens the Field Sidebar
		const { setActiveSidebar, doSetActiveControl, activeSidebar } =
			this.props;
		if (control.type === "table_field") {
			await doSetActiveControl(control, "", -1, "table");
		} else {
			await doSetActiveControl(control);
		}
		if (activeSidebar !== "field") {
			setActiveSidebar("field");
		}
	};

	reorderPageElements = (result) => {
		// Reorders PDF fields
		const { doReorderPageElements } = this.props;
		doReorderPageElements(result);
	};

	deleteElement = (control) => {
		// Deletes the particular PDF field
		const { doDeleteElement } = this.props;
		doDeleteElement(control);
	};

	rowActions = (type) => {
		const {
			doProcessNewRowControl,
			doReorderFieldToRow,
			doReorderRow,
			doMoveToRow,
			doReorderRowToField,
			pageElements,
		} = this.props;
		const { identifiers } = pageElements;

		// Contains all possible Row actions
		const actions = {
			new: function newField(result) {
				const { draggableId, destination } = result;
				const control = createControlForType(draggableId);
				const rowInternalId = destination.droppableId.split(" ")[0];
				if (
					pageElements.elements[rowInternalId].props.controls.length <
						3 &&
					canEnterRow(control.type)
				) {
					doProcessNewRowControl(
						control,
						identifiers,
						result,
						rowInternalId
					);
				}
			},
			fieldToRow: function fieldToRow(result) {
				const { draggableId, destination } = result;
				const control = pageElements.elements[draggableId];
				const rowInternalId = destination.droppableId.split(" ")[0];
				if (
					pageElements.elements[rowInternalId].props.controls.length <
						3 &&
					canEnterRow(control.type)
				) {
					doReorderFieldToRow(control, result, rowInternalId);
				}
			},
			reorder: function reorderRow(result) {
				const { destination, source } = result;
				const rowInternalId = destination.droppableId.split(" ")[0];
				const control =
					pageElements.elements[rowInternalId].props.controls[
						source.index
					];
				doReorderRow(control, result, rowInternalId);
			},
			moveToRow: function moveToRow(result) {
				const { destination, source } = result;
				const rowInternalIdSource = source.droppableId.split(" ")[0];
				const rowInternalId = destination.droppableId.split(" ")[0];
				const control =
					pageElements.elements[rowInternalIdSource].props.controls[
						source.index
					];
				doMoveToRow(
					control,
					result,
					rowInternalId,
					rowInternalIdSource
				);
			},
			rowToField: function rowToField(result) {
				const { source } = result;
				const rowInternalId = source.droppableId.split(" ")[0];
				const control =
					pageElements.elements[rowInternalId].props.controls[
						source.index
					];
				doReorderRowToField(control, result, rowInternalId);
			},
		};
		return actions[type];
	};

	doDragElementEnd = (result) => {
		const { destination, source, draggableId } = result;
		if (!destination) {
			return;
		}
		if (
			(destination.droppableId === source.droppableId &&
				destination.index === source.index) ||
			destination.droppableId === "elements-tab" ||
			(destination.droppableId.includes("add-row") &&
				destination.droppableId.split(" ")[0] === draggableId) ||
			(draggableId.includes("row") &&
				destination.droppableId.includes("add-row"))
		) {
			return;
		}
		// If element is dragged from Elements tab
		if (source.droppableId === "elements-tab") {
			if (
				destination.droppableId.includes("add-row") &&
				draggableId !== "add-row"
			) {
				// New Row field from elements excluding the add row field
				this.rowActions("new")(result);
			} else {
				this.createNewElement(result);
			}
		}
		// If PDF field is dragged
		if (source.droppableId === "fields-list") {
			if (
				destination.droppableId.includes("add-row") &&
				draggableId !== "add-row"
			) {
				// Regular Field is moved to the Row Field excluding the add row field
				this.rowActions("fieldToRow")(result);
			} else {
				// Regular field is moved around
				this.reorderPageElements(result);
			}
		}
		// If Row field is moved around
		if (source.droppableId.includes("add-row")) {
			if (source.droppableId === destination.droppableId) {
				// Row field is being reordered
				this.rowActions("reorder")(result);
			} else if (destination.droppableId.includes("add-row")) {
				// Row field is being dropped in a new row
				this.rowActions("moveToRow")(result);
			} else {
				// Row field is moved to the Fields list
				this.rowActions("rowToField")(result);
			}
		}
	};

	duplicateElement = (control, index) => {
		// Duplicates the selected PDF field
		const {
			doDuplicateElement,
			pageElements: { identifiers },
		} = this.props;
		doDuplicateElement(control, identifiers, index);
	};

	render() {
		const {
			activeSidebar,
			setActiveSidebar,
			isMobile,
			previewState,
			setPreviewState,
		} = this.props;

		return (
			<PDFViewWrapper>
				{isMobile ? (
					<PDFViewPlaceholder className="placeholder">
						<p>
							This builder is only available on Desktop and Tablet
							screens. We are working to ensure it is also
							available on Mobile.
						</p>
					</PDFViewPlaceholder>
				) : (
					// <Suspense fallback={<FieldLoader />}>
					<ErrorBoundary>
						<DragDropContext
							onDragEnd={(result) =>
								this.doDragElementEnd(result)
							}
						>
							<ControlSidebar
								active={activeSidebar === "controls"}
								setActiveSidebar={setActiveSidebar}
								activeSidebar={activeSidebar}
								previewState={previewState}
								createClickedNewElement={
									this.createClickedNewElement
								}
								setPreviewState={setPreviewState}
							/>
							<PDFPage
								active={activeSidebar.length > 0}
								deleteElement={this.deleteElement}
								duplicateElement={this.duplicateElement}
								editFieldControl={this.editFieldControl}
								previewState={previewState}
							/>
						</DragDropContext>
						<FieldSidebar
							active={activeSidebar === "field"}
							setActiveSidebar={setActiveSidebar}
							activeSidebar={activeSidebar}
						/>
					</ErrorBoundary>
					// </Suspense>
				)}
			</PDFViewWrapper>
		);
	}
}

PDFView.propTypes = {
	activeSidebar: PropTypes.string.isRequired,
	isMobile: PropTypes.bool.isRequired,
	setActiveSidebar: PropTypes.func.isRequired,
	pageElements: PropTypes.shape({
		elements: PropTypes.object,
		elementIds: PropTypes.array,
		identifiers: PropTypes.objectOf(PropTypes.bool).isRequired,
	}).isRequired,
	doReorderPageElements: PropTypes.func.isRequired,
	doProcessNewControl: PropTypes.func.isRequired,
	doDuplicateElement: PropTypes.func.isRequired,
	doDeleteElement: PropTypes.func.isRequired,
	doSetActiveControl: PropTypes.func.isRequired,
	previewState: PropTypes.bool.isRequired,
	doProcessNewRowControl: PropTypes.func.isRequired,
	doReorderFieldToRow: PropTypes.func.isRequired,
	doReorderRow: PropTypes.func.isRequired,
	doMoveToRow: PropTypes.func.isRequired,
	doReorderRowToField: PropTypes.func.isRequired,
	setPreviewState: PropTypes.func.isRequired,
};

export default PDFView;

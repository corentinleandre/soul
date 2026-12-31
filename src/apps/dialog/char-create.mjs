import { systemPath } from "../../constants.mjs";

// Similar syntax to importing, but note that
// this is object destructuring rather than an actual import
const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api

export class CharCreate extends HandlebarsApplicationMixin(ApplicationV2) {

  static DEFAULT_OPTIONS = {
    tag: "form",
    form: {
      handler: CharCreate.handleForm,
      submitOnChange: false,
      closeOnSubmit: false
    },
    actions: {
      action: CharCreate.action
    }
  }

  static PARTS = {
    main: {
      template: systemPath("templates/dialog/character/char-create.hbs")
    }
  }

  /* -------------------------------------------------- */
  /*   Actions                                          */
  /* -------------------------------------------------- */


  /**
   * Process form submission for the sheet
   * @this {MyApplication}                      The handler is called with the application as its bound scope
   * @param {SubmitEvent} event                   The originating form submission event
   * @param {HTMLFormElement} form                The form element that was submitted
   * @param {FormDataExtended} formData           Processed data for the submitted form
   * @returns {Promise<void>}
   */
  static async handleForm(event, form, formData) {
    // Do things with the returned FormData
  }

  /**
   * @param {PointerEvent} event - The originating click event
   * @param {HTMLElement} target - the capturing HTML element which defined a [data-action]
   */
  static action(event, target) {
    console.log(this) // logs the specific application class instance
  }

  /* -------------------------------------------------- */
  /*   Render + Event Listeners                         */
  /* -------------------------------------------------- */

  async _prepareContext(options) {
    const context = await super._prepareContext(options);

    return context;
  }

  /**
  * Prepare context that is specific to only a single rendered part.
  *
  * It is recommended to augment or mutate the shared context so that downstream methods like _onRender have
  * visibility into the data that was used for rendering. It is acceptable to return a different context object
  * rather than mutating the shared context at the expense of this transparency.
  *
  * @param {string} partId                         The part being rendered
  * @param {ApplicationRenderContext} context      Shared context provided by _prepareContext
  * @returns {Promise<ApplicationRenderContext>}   Context data for a specific part
  * @protected
  */
  async _preparePartContext(partId, context) {
    context.partId = `${this.id}-${partId}`;
    return context;
  }

  /** @override */
  _configureRenderOptions(options) {
    // This fills in `options.parts` with an array of ALL part keys by default
    // So we need to call `super` first
    super._configureRenderOptions(options);
  }

  /**
   * Actions performed after any render of the Application.
   * Post-render steps are not awaited by the render process.
   * @param {ApplicationRenderContext} context      Prepared context data
   * @param {RenderOptions} options                 Provided render options
   * @protected
  */
  _onRender(context, options) {

  }

}
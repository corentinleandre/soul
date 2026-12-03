import ItemDataModel from "../abstract/item-data-model.mjs"
import Descending from "./components/abstract/descending.mjs"

const { SchemaField, NumberField, StringField } = foundry.data.fields;

/**
 * Simple data model for skills as items.
 */
export default class Skill extends ItemDataModel.mixin(Descending) {

  /**
   * Metadata that describes this DataModel
   * @type { ItemDataModelMetadata }
   */
  static metadata = Object.freeze(foundry.utils.mergeObject(this.mixedMetadata(),{
    permanent: true
  }, { inplace: false }));

  /** @inheritdoc */
  static LOCALIZATION_PREFIXES = ["SOUL.Skills"];

  /* -------------------------------------------------- */

  /** @inheritdoc */
  static defineSchema(){
    return {
      ...super.defineSchema(),
      type: new StringField({required:true, choices:game.soul.config.skillTypes, initial:"advanced"}),
      skillId: new StringField({required:true, initial:"Skill"}),
      skillLabel: new StringField({required:true, initial:"SOUL.Skills.skill"}),
      subskillId: new StringField(),
      subskillLabel: new StringField(),
      description: new StringField({initial:"Description here"}),
      level: new NumberField({required: true, integer: true, min: -1, initial: -1}),
      maxLevel: new NumberField({required: true, integer:true, min: -1, initial: -1}),
      maxMod: new NumberField({integer:true, initial:0}),
      stat: new StringField({required:true, choices:game.soul.config.stats, initial:"intelligence"}),
      modifier: new NumberField({integer: true, initial:0})
    }
  }

  /* -------------------------------------------- */
  /*  Inherited from ItemDatalModel               */
  /* -------------------------------------------- */

  /** @inheritdoc */
  descend(actor){
    console.log("receiving actor")
    console.log(actor)
    this.statValue = actor.system[this.stat]?.value ?? 0;
    this.value = this.getSkillValue(this.statValue);
  }

  get isSkill() {
    return true;
  }

  get isTrained(){
    return this.level > -1;
  }

  get skillValue(){
    return this.getSkillValue(this.statValue);
  }

  get levelLimit(){
    return this.maxLevel + this.maxMod;
  }

  resetModifier(){
    this.modifier = 0;
  }

  getSkillValue(stat){
    if(this.isTrained){
      return stat + this.modifier + (this.level*10);
    }else{
      return Math.ceil(stat/2);
    }
  }

}
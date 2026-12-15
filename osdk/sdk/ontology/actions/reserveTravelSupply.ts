import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reserveTravelSupply {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityAvailable: {
      displayName: 'CapacityAvailable';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    supplierCode: {
      displayName: 'SupplierCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplyType: {
      displayName: 'SupplyType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitPrice: {
      displayName: 'UnitPrice';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Reserves capacity for a travel supply resource linked to an active booking coordination.
   */
  export interface Params {
    readonly capacityAvailable: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly supplierCode: ActionParam.PrimitiveType<'string'>;

    readonly supplyType: ActionParam.PrimitiveType<'string'>;

    readonly unitPrice?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reserves capacity for a travel supply resource linked to an active booking coordination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reserveTravelSupply.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reserveTravelSupply.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reserves capacity for a travel supply resource linked to an active booking coordination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityAvailable
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"string">} supplierCode
 * @param {ActionParam.PrimitiveType<"string">} supplyType
 * @param {ActionParam.PrimitiveType<"double">} [unitPrice]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reserveTravelSupply extends ActionDefinition<reserveTravelSupply.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reserveTravelSupply';
    description: 'Reserves capacity for a travel supply resource linked to an active booking coordination.';
    displayName: 'Reserve Travel Supply';
    modifiedEntities: {
      TravelSupplyCoordination: {
        created: true;
        modified: false;
      };
    };
    parameters: reserveTravelSupply.ParamsDefinition;
    rid: 'ri.action.reserve-travel-supply';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reserve-travel-supply';

    signatures: reserveTravelSupply.Signatures;
  };
  apiName: 'reserveTravelSupply';
  type: 'action';
  unsanitizedApiName: 'reserve-travel-supply';
  osdkMetadata: typeof $osdkMetadata;
}

export const reserveTravelSupply: reserveTravelSupply = {
  apiName: 'reserveTravelSupply',
  type: 'action',
  unsanitizedApiName: 'reserve-travel-supply',
  osdkMetadata: $osdkMetadata,
};

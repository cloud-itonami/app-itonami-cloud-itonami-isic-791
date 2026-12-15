import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ItineraryBooking } from './ItineraryBooking.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type { RolloutPhase } from './RolloutPhase.js';
import type { GovernorCheckResult } from './GovernorCheckResult.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BookingStatusRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentPhase'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorCheckPassed'
    | 'retryCount'
    | 'statusTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly booking: $SingleLinkAccessor<ItineraryBooking>;
    readonly checkResults: GovernorCheckResult.ObjectSet;
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly phases: RolloutPhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPhase'
     */
    readonly currentPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorCheckPassed'
     */
    readonly governorCheckPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetryCount'
     */
    readonly retryCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatusTimestamp'
     */
    readonly statusTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BookingStatusRecord, BookingStatusRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BookingStatusRecord.Props = keyof BookingStatusRecord.Props,
  > = $Osdk.Instance<BookingStatusRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BookingStatusRecord.Props = keyof BookingStatusRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BookingStatusRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BookingStatusRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BookingStatusRecord.ObjectSet;
    props: BookingStatusRecord.Props;
    linksType: BookingStatusRecord.Links;
    strictProps: BookingStatusRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'BookingStatusRecord';
    description: 'Tracks the lifecycle state of a booking through the propose-only coordination workflow.';
    displayName: 'Booking Status Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      booking: $ObjectMetadata.Link<ItineraryBooking, false>;
      checkResults: $ObjectMetadata.Link<GovernorCheckResult, true>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      phases: $ObjectMetadata.Link<RolloutPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPhase'
       */
      currentPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorCheckPassed'
       */
      governorCheckPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetryCount'
       */
      retryCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatusTimestamp'
       */
      statusTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BookingStatusRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const BookingStatusRecord = {
  type: 'object',
  apiName: 'BookingStatusRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BookingStatusRecord',
  },
} satisfies BookingStatusRecord & { internalDoNotUseMetadata: { rid: string } } as BookingStatusRecord;

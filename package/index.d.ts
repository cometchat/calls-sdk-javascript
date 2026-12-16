import * as v from 'valibot';

declare type AllEvents = AllSDKEvents & InternalEvents;

declare type AllSDKEvents = MobileSDKEvents & WebSDKEvents;

declare interface AnyProperties {
    [prop: string]: any;
}

export declare type APIErrorResponse = {
    message: string;
    devMessage: string;
    source: string;
    code: string;
};

export declare type AudioInputDevice = MediaDeviceInfo & {
    kind: Extract<MediaDeviceKind, 'audioinput'>;
};

declare type AudioMode = {
    type: AudioModeType;
    selected: boolean;
    uid?: string;
    name?: string;
};

declare type AudioModeType = 'BLUETOOTH' | 'EARPIECE' | 'HEADPHONES' | 'SPEAKER';

export declare type AudioOutputDevice = MediaDeviceInfo & {
    kind: Extract<MediaDeviceKind, 'audiooutput'>;
};

declare class CallAppSettings {
    private appId;
    private region;
    private host?;
    constructor(builder?: CallAppSettingsBuilder);
    setAppId(appId: string): this;
    setRegion(region: Region): this;
    setHost(host: Host): this;
    getAppId(): string;
    getRegion(): Region;
    getHost(): Host | undefined;
}

declare type CallAppSettings_2 = v.InferOutput<typeof CallAppSettingsSchema>;

declare class CallAppSettingsBuilder {
    appId: string;
    region: Region;
    host?: Host;
    /**
     * Method to set appId of the app.
     * @param {string} appId appId of the app
     * @returns
     */
    setAppId(appId: string): this;
    /**
     * Method to set region of the app.
     * @param {Region} region region of the app.
     * @returns {void}
     */
    setRegion(region: Region): this;
    /**
     * Method to set host/domain of the app.
     * @param {string} host host/domain of the app.
     * @returns {void}
     */
    setHost(host: Host): this;
    /**
     * This method will return an object of the CallsAppSettings class.
     * @returns {CallAppSettings} Returns the CallsAppSettings instance
     */
    build(): CallAppSettings;
}

declare const CallAppSettingsSchema: v.ObjectSchema<{
    readonly appId: v.StringSchema<undefined>;
    readonly region: v.SchemaWithPipe<readonly [v.StringSchema<undefined>, v.TransformAction<string, string>, v.UnionSchema<[v.LiteralSchema<"eu", undefined>, v.LiteralSchema<"us", undefined>, v.LiteralSchema<"in", undefined>, v.LiteralSchema<"EU", undefined>, v.LiteralSchema<"US", undefined>, v.LiteralSchema<"IN", undefined>], undefined>]>;
    readonly authKey: v.OptionalSchema<v.StringSchema<undefined>, undefined>;
    readonly adminHost: v.OptionalSchema<v.StringSchema<undefined>, undefined>;
    readonly clientHost: v.OptionalSchema<v.StringSchema<undefined>, undefined>;
    readonly host: v.OptionalSchema<v.StringSchema<undefined>, undefined>;
    /**
     * Where the Chat SDK keeps its logged-in user: `'local'` or `'session'`, as
     * `CometChat.StorageMode`. Unset or `null`: detected from the Chat SDK's
     * data in sessionStorage. Set it when the app switches storage modes in one
     * tab, or uses the Calls SDK before `CometChat.init()` in session mode.
     */
    readonly storageMode: v.OptionalSchema<v.NullableSchema<v.PicklistSchema<["local", "session"], undefined>, undefined>, undefined>;
}, undefined>;

declare const CallConstants: {
    readonly MODE: {
        readonly DEFAULT: "DEFAULT";
        readonly SPOTLIGHT: "SPOTLIGHT";
        readonly GRID: "TILE";
    };
    readonly CALL_TYPE: {
        readonly AUDIO: "audio";
        readonly VIDEO: "video";
    };
    readonly RECEIVER_TYPE_GROUP: "group";
    readonly RECEIVER_TYPE_USER: "user";
    readonly CALL_KEYS: {
        readonly CALL_DATA: "data";
        readonly CALL_ID: "id";
        readonly CALL_SESSION_ID: "sessionid";
        readonly CALL_RECEIVER: "receiver";
        readonly CALL_INITIATOR: "initiator";
        readonly CALL_SENDER: "sender";
        readonly CALL_RECEIVER_TYPE: "receiverType";
        readonly CALL_STATUS: "status";
        readonly CALL_TYPE: "type";
        readonly CALL_INITIATED_AT: "initiatedAt";
        readonly CALL_JOINED_AT: "joinedAt";
        readonly CALL_LEFT_AT: "leftAt";
        readonly CALL_METADATA: "metadata";
        readonly CALL_ENTITIES: "entities";
        readonly CALL_ENTITY_TYPE: "entityType";
        readonly CALL_ENTITY: "entity";
        readonly CALL_ENTITY_USER: "user";
        readonly CALL_ENTITY_GROUP: "group";
    };
    readonly CALL_STATUS: {
        readonly INITIATED: "initiated";
        readonly ONGOING: "ongoing";
        readonly UNANSWERED: "unanswered";
        readonly REJECTED: "rejected";
        readonly BUSY: "busy";
        readonly CANCELLED: "cancelled";
        readonly ENDED: "ended";
    };
    readonly AUDIO_INPUT_DEVICES: "audioInputDevices";
    readonly AUDIO_OUTPUT_DEVICES: "audioOutputDevices";
    readonly VIDEO_INPUT_DEVICES: "videoInputDevices";
    readonly POST_MESSAGES: {
        readonly TYPES: {
            readonly ACTION_MESSAGE: "cometchat_action_message";
            readonly HANGUP: "hangup";
            readonly COMETCHAT_RTC_SETTINGS: "cometchat_rtc_settings";
        };
        readonly ACTIONS: {
            readonly USER_JOINED: "onUserJoined";
            readonly USER_LEFT: "onUserLeft";
            readonly USER_LIST_CHANGED: "onUserListChanged";
            readonly INITIAL_DEVICE_LIST: "initialDeviceList";
            readonly DEVICE_CHANGE: "onDeviceChange";
            readonly LOAD: "LOAD";
            readonly CHANGE_AUDIO_INPUT: "changeAudioInput";
            readonly CHANGE_AUDIO_OUTPUT: "changeAudioOutput";
            readonly CHANGE_VIDEO_INPUT: "changeVideoInput";
            readonly MUTE_AUDIO: "muteAudio";
            readonly UNMUTE_AUDIO: "unmuteAudio";
            readonly PAUSE_VIDEO: "pauseVideo";
            readonly UNPAUSE_VIDEO: "unPauseVideo";
            readonly SWITCH_MODE: "switchMode";
            readonly START_SCREENSHARE: "startScreenShare";
            readonly STOP_SCREENSHARE: "stopScreenShare";
            readonly END_CALL: "endCall";
            readonly START_RECORDING: "startRecording";
            readonly STOP_RECORDING: "stopRecording";
            readonly RECORDING_TOGGLED: "onRecordingToggled";
            readonly USER_MUTED: "onUserMuted";
            readonly ON_USER_UNMUTED: "onUserUnMuted";
            readonly SCREEN_SHARE_STARTED: "SCREEN_SHARE_STARTED";
            readonly SCREEN_SHARE_STOPPED: "SCREEN_SHARE_ENDED";
            readonly SWITCH_TO_VIDEO_CALL: "switchedToVideo";
            readonly SWITCHED_TO_VIDEO_CALL: "onCallSwitchedToVideo";
            readonly OPEN_VIRTUAL_BACKGROUND: "openVirtualBackgroundMenu";
            readonly SET_BACKGROUND_BLUR: "setBackgroundBlur";
            readonly SET_BACKGROUND_IMAGE: "setBackgroundImage";
        };
    };
    readonly MEDIA_DEVICE: {
        readonly ID: "id";
        readonly NAME: "name";
        readonly ACTIVE: "active";
    };
    readonly ZOOM_BUTTON_DEFAULT_PARAMS: {
        readonly position: "bottom-right";
        readonly visible: true;
    };
    readonly NAME_LABEL_DEFAULT_PARAMS: {
        readonly position: "bottom-left";
        readonly visible: true;
        readonly color: "rgba(27, 27, 27, 0.4)";
    };
    readonly NETWORK_LABEL_DEFAULT_PARAMS: {
        readonly position: "bottom-right";
        readonly visible: true;
    };
    readonly MAIN_VIDEO_CONTAINER_SETTINGS: {
        readonly KEYS: {
            readonly POSITION: "position";
            readonly VISIBILITY: "visible";
            readonly LEGACY_VISIBILITY: "visibility";
            readonly COLOR: "color";
        };
    };
};

declare class CallGroup {
    protected guid: string;
    protected name: string;
    protected icon: string;
    constructor(object: any);
    getGuid(): string;
    setGuid(guid: string): void;
    getName(): string;
    setName(name: string): void;
    getIcon(): string;
    setIcon(icon: string): void;
    toString(): string;
    static getGroupFromJson(object: any): CallGroup;
}

/**
 * Represents a call log.
 */
export declare class CallLog {
    /**
     * The session ID of the call log.
     */
    private sessionId;
    /**
     * The total audio minutes of the call log.
     */
    private totalAudioMinutes;
    /**
     * The total video minutes of the call log.
     */
    private totalVideoMinutes;
    /**
     * The total duration of the call log.
     */
    private totalDuration;
    /**
     * Whether the call log has a recording.
     */
    private hasRecording;
    /**
     * The time the call was initiated at.
     */
    private initiatedAt;
    /**
     * The time the call started at. Sent by the calls host in place of
     * `initiatedAt`; read {@link getStartedAt} and fall back to
     * {@link getInitiatedAt} when only one of the two is present.
     */
    private startedAt;
    /**
     * The call category of the call log.
     */
    private callCategory;
    /**
     * The mode of the call log. Sent by the calls host in place of
     * `callCategory`; read {@link getMode} and fall back to
     * {@link getCallCategory} when only one of the two is present.
     */
    private mode;
    /**
     * @type {CallUser}
     * The initiator of the call log.
     */
    private initiator;
    /**
     * @type {CallUser | CallGroup}
     * The receiver of the call log.
     */
    private receiver;
    /**
     * The receiver type of the call log.
     */
    private receiverType;
    /**
     * The status of the call log.
     */
    private status;
    /**
     * The total duration in minutes of the call log.
     */
    private totalDurationInMinutes;
    /**
     * The total number of participants in the call log.
     */
    private totalParticipants;
    /**
     * The type of the call log.
     */
    private type;
    /**
     * The message ID of the call log.
     */
    private mid;
    /**
     * The time the call ended at.
     */
    private endedAt;
    /**
     * @type {Participant[]}
     * The participants of the call log.
     */
    private participants;
    /**
     * @type {Recording[]}
     * The recordings of the call log.
     */
    private recordings;
    /**
     * @type {Transcription[]}
     * The transcripts of the call log. Only populated when the request opted in
     * via `CallLogRequestBuilder.setHasTranscriptions(true)`.
     */
    private transcriptions;
    /**
     * Creates a new instance of CallLog.
     * @param data - The data to initialize the call log with.
     */
    constructor(data: any);
    /**
     * Gets the session ID of the call log.
     * @returns The session ID of the call log.
     */
    getSessionID(): string;
    /**
     * Sets the session ID of the call log.
     * @param value - The session ID to set.
     */
    setSessionID(value: string): void;
    /**
     * Gets the total audio minutes of the call log.
     * @returns The total audio minutes of the call log.
     */
    getTotalAudioMinutes(): number;
    /**
     * Sets the total audio minutes of the call log.
     * @param value - The total audio minutes to set.
     */
    setTotalAudioMinutes(value: number): void;
    /**
     * Gets the total video minutes of the call log.
     * @returns The total video minutes of the call log.
     */
    getTotalVideoMinutes(): number;
    /**
     * Sets the total video minutes of the call log.
     * @param value - The total video minutes to set.
     */
    setTotalVideoMinutes(value: number): void;
    /**
     * Gets the total duration of the call log.
     * @returns The total duration of the call log.
     */
    getTotalDuration(): string;
    /**
     * Sets the total duration of the call log.
     * @param value - The total duration to set.
     */
    setTotalDuration(value: string): void;
    /**
     * Gets whether the call log has a recording.
     * @returns Whether the call log has a recording.
     */
    getHasRecording(): boolean;
    /**
     * Sets whether the call log has a recording.
     * @param value - Whether the call log has a recording.
     */
    setHasRecording(value: boolean): void;
    /**
     * Gets the time the call was initiated at.
     * @returns The time the call was initiated at.
     */
    getInitiatedAt(): number;
    /**
     * Sets the time the call was initiated at.
     * @param value - The time the call was initiated at.
     */
    setInitiatedAt(value: number): void;
    /**
     * Gets the time the call started at.
     * @returns The time the call started at.
     */
    getStartedAt(): number;
    /**
     * Sets the time the call started at.
     * @param value - The time the call started at.
     */
    setStartedAt(value: number): void;
    /**
     * Gets the mode of the call log.
     * @returns The mode of the call log.
     */
    getMode(): string;
    /**
     * Sets the mode of the call log.
     * @param value - The mode to set.
     */
    setMode(value: string): void;
    /**
     * Gets the call category of the call log.
     * @returns The call category of the call log.
     */
    getCallCategory(): string;
    /**
     * Sets the call category of the call log.
     * @param value - The call category to set.
     */
    setCallCategory(value: string): void;
    /**
     * Gets the initiator of the call log.
     * @returns The initiator of the call log.
     */
    getInitiator(): CallUser;
    /**
     * Sets the initiator of the call log.
     * @param value - The initiator to set.
     */
    setInitiator(value: CallUser): void;
    /**
     * Gets the receiver of the call log.
     * @returns The receiver of the call log.
     */
    getReceiver(): CallUser | CallGroup;
    /**
     * Sets the receiver of the call log.
     * @param value - The receiver to set.
     */
    setReceiver(value: CallUser | CallGroup): void;
    /**
     * Gets the receiver type of the call log.
     * @returns The receiver type of the call log.
     */
    getReceiverType(): string;
    /**
     * Sets the receiver type of the call log.
     * @param value - The receiver type to set.
     */
    setReceiverType(value: string): void;
    /**
     * Gets the status of the call log.
     * @returns The status of the call log.
     */
    getStatus(): string;
    /**
     * Sets the status of the call log.
     * @param value - The status to set.
     */
    setStatus(value: string): void;
    /**
     * Gets the total duration in minutes of the call log.
     * @returns The total duration in minutes of the call log.
     */
    getTotalDurationInMinutes(): number;
    /**
     * Sets the total duration in minutes of the call log.
     * @param value - The total duration in minutes to set.
     */
    setTotalDurationInMinutes(value: number): void;
    /**
     * Gets the total number of participants in the call log.
     * @returns The total number of participants in the call log.
     */
    getTotalParticipants(): number;
    /**
     * Sets the total number of participants in the call log.
     * @param value - The total number of participants to set.
     */
    setTotalParticipants(value: number): void;
    /**
     * Gets the type of the call log.
     * @returns The type of the call log.
     */
    getType(): string;
    /**
     * Sets the type of the call log.
     * @param value - The type to set.
     */
    setType(value: string): void;
    /**
     * Gets the message ID of the call log.
     * @returns The message ID of the call log.
     */
    getMid(): string;
    /**
     * Sets the message ID of the call log.
     * @param value - The message ID to set.
     */
    setMid(value: string): void;
    /**
     * Gets the time the call ended at.
     * @returns The time the call ended at.
     */
    getEndedAt(): number;
    /**
     * Sets the time the call ended at.
     * @param value - The time the call ended at.
     */
    setEndedAt(value: number): void;
    /**
     * Gets the participants of the call log.
     * @returns The participants of the call log.
     */
    getParticipants(): Participant_2[];
    /**
     * Sets the participants of the call log.
     * @param value - The participants to set.
     */
    setParticipants(value: Participant_2[]): void;
    /**
     * Gets the recordings of the call log.
     * @returns The recordings of the call log.
     */
    getRecordings(): Recording[];
    /**
     * Sets the recordings of the call log.
     * @param value - The recordings to set.
     */
    setRecordings(value: Recording[]): void;
    /**
     * Gets the transcripts of the call log.
     * @returns The transcripts of the call log, or an empty array when the server
     * omitted them — never `undefined`. The array is absent unless the request
     * opted in via `CallLogRequestBuilder.setHasTranscriptions(true)`, and the
     * server currently omits it even then, so callers must not have to null-check.
     */
    getTranscriptions(): Transcription[];
    /**
     * Sets the transcripts of the call log.
     * @param value - The transcripts to set.
     */
    setTranscriptions(value: Transcription[]): void;
    /**
     * Creates a new instance of CallLog from JSON data.
     * @param data - The JSON data to create the call log from.
     * @returns A new instance of CallLog created from the JSON data.
     */
    static callLogFromJson(data: any): CallLog;
}

/**
 * Represents a request to fetch call logs.
 */
declare class CallLogRequest {
    /**
     * The maximum number of call logs to fetch.
     */
    private limit;
    /**
     * The total number of pages of call logs.
     */
    private totalPages;
    /**
     * The current page of call logs.
     */
    private currentPage;
    /**
     * The type of call to filter by.
     */
    private callType;
    /**
     * The status of call to filter by.
     */
    private callStatus;
    /**
     * Whether the call has a recording or not.
     */
    private hasRecording;
    /**
     * Whether to restrict the list to calls that have transcripts (and have the
     * server attach each call's `transcriptions` array).
     */
    private hasTranscriptions;
    /**
     * The category of call to filter by.
     */
    private callCategory;
    /**
     * The direction of call to filter by.
     */
    private callDirection;
    /**
     * The user ID to filter by.
     */
    private uid;
    /**
     * The group ID to filter by.
     */
    private guid;
    /**
     * The authentication token to use for the API call.
     */
    private authToken;
    /**
     * Whether an API call is currently in progress.
     */
    private inProgress;
    /**
     * Creates a new CallLogRequest instance.
     * @param builder The builder object to use for constructing the request.
     */
    constructor(builder: CallLogRequestBuilder);
    /**
     * Fetches the next page of call logs.
     * @returns A promise that resolves to an array of CallLog objects, or rejects with a CometChatCallsException if there was an error.
     */
    fetchNext(): Promise<CallLog[]>;
    /**
     * Fetches the previous page of call logs.
     * @returns A promise that resolves to an array of CallLog objects, or an empty array if there are no previous pages, or rejects with a CometChatCallsException if there was an error..
     */
    fetchPrevious(): Promise<CallLog[] | []>;
    /**
     * Gets the page the cursor currently sits on.
     * @returns The current page, or `0` before the first successful fetch.
     */
    getCurrentPage(): number;
    /**
     * Gets the number of pages the server reported.
     * @returns The total page count, or `0` before the first successful fetch.
     */
    getTotalPages(): number;
    /**
     * Makes an API call to fetch call logs.
     * @param isFetchNext Whether to fetch the next page of call logs.
     * @returns A promise that resolves to an array of CallLog objects, or rejects with a CometChatCallsException if there was an error.
     */
    private makeAPICall;
    /**
     * Gets the filter parameters for the API call.
     * @param isNext Whether to fetch the next page of call logs.
     * @returns The filter parameters object.
     */
    private getParams;
    /**
     * Parses the API response and returns an array of CallLog objects.
     * @param response The API response string.
     * @returns An array of CallLog objects.
     */
    private getCallLogList;
}

/**
 * A builder class for creating a request to fetch call logs.
 */
declare class CallLogRequestBuilder {
    /** @private */ limit: number;
    /** @private */ callType: string;
    /** @private */ callStatus: string;
    /** @private */ hasRecording: boolean;
    /** @private */ hasTranscriptions: boolean;
    /** @private */ callCategory: string;
    /** @private */ callDirection: string;
    /** @private */ uid: string;
    /** @private */ guid: string;
    /** @private */ authToken: string;
    /**
     * Sets the limit of call logs to be fetched.
     * @param limit - The number of call logs to be fetched.
     * @returns The CallLogRequestBuilder object.
     */
    setLimit(limit: number): this;
    /**
     * Sets the type of call to be fetched.
     * @param callType - The type of call to be fetched. Can be either 'video' or 'audio'.
     * @returns The CallLogRequestBuilder object.
     */
    setCallType(callType: 'video' | 'audio'): this;
    /**
     * Sets the status of call to be fetched.
     * @param callStatus - The status of call to be fetched. Can be either 'ongoing', 'busy', 'rejected', 'cancelled', 'ended' or 'missed'.
     * @returns The CallLogRequestBuilder object.
     */
    setCallStatus(callStatus: 'ongoing' | 'busy' | 'rejected' | 'cancelled' | 'ended' | 'missed'): this;
    /**
     * Sets whether the call has recording or not.
     * @param hasRecording - Whether the call has recording or not.
     * @returns The CallLogRequestBuilder object.
     */
    setHasRecording(hasRecording: boolean): this;
    /**
     * Sets whether only calls that have transcripts should be fetched. Opting in
     * also makes the server attach each call's `transcriptions` array, readable
     * via `CallLog.getTranscriptions()`.
     * @param hasTranscriptions - Whether to restrict the list to transcribed calls.
     * @returns The CallLogRequestBuilder object.
     */
    setHasTranscriptions(hasTranscriptions: boolean): this;
    /**
     * Sets the category of call to be fetched.
     * @param callCategory - The category of call to be fetched. Can be either 'call' or 'meet'.
     * @returns The CallLogRequestBuilder object.
     */
    setCallCategory(callCategory: 'call' | 'meet'): this;
    /**
     * Sets the direction of call to be fetched.
     * @param callDirection - The direction of call to be fetched. Can be either 'incoming' or 'outgoing'.
     * @returns The CallLogRequestBuilder object.
     */
    setCallDirection(callDirection: 'incoming' | 'outgoing'): this;
    /**
     * Sets the user ID of the call logs to be fetched.
     * @param uid - The user ID of the call logs to be fetched.
     * @returns The CallLogRequestBuilder object.
     */
    setUid(uid: string): this;
    /**
     * Sets the group ID of the call logs to be fetched.
     * @param guid - The group ID of the call logs to be fetched.
     * @returns The CallLogRequestBuilder object.
     */
    setGuid(guid: string): this;
    /**
     * Sets the authorization token for the request.
     * @param authToken - The authorization token for the request.
     * @returns The CallLogRequestBuilder object.
     */
    setAuthToken(authToken: string): this;
    /**
     * Builds and returns the CallLogRequest object.
     * @returns The CallLogRequest object.
     */
    build(): CallLogRequest;
}

/**
 * A remote participant of a call session, as reported by
 * `CometChatCalls.getParticipants()` / `session.getParticipants()` and by the
 * `onParticipantListChanged` / `onParticipantJoined` / `onParticipantLeft`
 * listeners.
 *
 * Named `CallParticipant` rather than `Participant` because two other public
 * `Participant` types already exist: the store's
 * `HumanParticipant | VirtualParticipant` and the v4 `CallLog` participant.
 */
export declare type CallParticipant = v.InferOutput<typeof ParticipantSchema>;

export declare type CallReceiverType = 'user' | 'group';

export declare interface CallSession extends InstanceMethodsOf<typeof SessionMethods, (typeof SESSION_CORE_OWN_METHODS)[number]> {
}

/**
 * The session object of the SDK (design-docs/SESSION_OBJECT_DESIGN.md,
 * amended 2026-09-06): the handle {@link CometChatCalls.connect} /
 * {@link CometChatCalls.initiateCall} hand back and
 * {@link CometChatCalls.getActiveSession} reports. Like the Android / iOS
 * `CallSession` it is a **singleton**: it always describes the session the
 * SDK currently owns — prepared with `connect()` or joined directly with
 * `joinSession()` — so a handle kept from an earlier session reports the
 * newer one rather than going stale. It carries the identity of that session
 * (`sessionId`, `callToken`, the frozen `settings`), the outcome of its
 * prepare (`prepareStatus`, `error`) and every session method of
 * `CometChatCalls` (`muteAudio()`, `setLayout()`, `startScreenSharing()`, …)
 * as an instance method that acts while a session is live and warns
 * otherwise. {@link join} performs the actual join, {@link leave} cancels the
 * prepare or leaves the call.
 *
 * `connect()` rejects when the prepare failed (the same exception is left on
 * {@link SessionCore.error}); {@link join} still works afterwards, as a
 * direct join with the settings frozen at prepare — prepare is an
 * optimisation, never a blocker.
 *
 * Same name and surface as the Android / iOS `CallSession`.
 */
export declare class CallSession extends SessionCore<SessionSettings, WebSDKEvents> {
    private readonly driver;
    /* Excluded from this release type: __constructor */
    /**
     * Joins the session this object describes and mounts the call UI into
     * `container`.
     *
     * - Prepared (or still preparing — the prepare is awaited first): the
     *   actual join. The user becomes visible, `onSessionJoined` fires, then the
     *   local tracks are created. Near-instant.
     * - The prepare failed / expired and nothing is live: a normal direct join
     *   with the settings frozen at prepare.
     * - The prepare was cancelled (`leave()` / `leaveSession()`):
     *   `SESSION_CANCELLED` — `connect()` again to prepare it afresh.
     * - Already joined (through this object or directly): no-op success.
     * - Nothing was ever prepared or joined: `VALIDATION_ERROR`.
     */
    join(container: HTMLElement): Promise<Result<void, JoinSessionException>>;
}

/* Excluded from this release type: CallSessionDriver */

declare class CallSettings {
    static POSITION_TOP_LEFT: string;
    static POSITION_TOP_RIGHT: string;
    static POSITION_BOTTOM_LEFT: string;
    static POSITION_BOTTOM_RIGHT: string;
    static POSITION: {
        readonly TOP_LEFT: "top-left";
        readonly TOP_RIGHT: "top-right";
        readonly BOTTOM_LEFT: "bottom-left";
        readonly BOTTOM_RIGHT: "bottom-right";
    };
    static ASPECT_RATIO_DEFAULT: string;
    static ASPECT_RATIO_CONTAIN: string;
    static ASPECT_RATIO_COVER: string;
    static ASPECT_RATIO: {
        readonly DEFAULT: "default";
        readonly CONTAIN: "contain";
        readonly COVER: "cover";
    };
    private defaultLayout;
    private isAudioOnly;
    private mode;
    private ShowEndCallButton;
    private ShowMuteAudioButton;
    private ShowPauseVideoButton;
    private ShowScreenShareButton;
    private ShowSwitchModeButton;
    private StartAudioMuted;
    private StartVideoMuted;
    private localizedObject;
    private ShowRecordingButton;
    private idleTimeoutPeriod;
    private StartRecordingOnCallStart;
    private callListener;
    private ShowSwitchToVideoCallButton;
    private VirtualBackground;
    private ShowVirtualBackgroundSetting;
    private MainVideoContainerSetting;
    constructor(builder?: CallSettingsBuilder);
    getCallListener(): OngoingCallListener;
    isRecordingButtonEnabled(): boolean;
    getIdleTimeoutPeriod(): number;
    shouldStartRecordingOnCallStart(): boolean;
    isAudioOnlyCall(): boolean;
    isDefaultLayoutEnabled(): boolean;
    getMode(): "TILE" | "SPOTLIGHT" | "DEFAULT" | undefined;
    getStartWithAudioMuted(): boolean;
    getStartWithVideoMuted(): boolean;
    isEndCallButtonEnabled(): boolean;
    isMuteAudioButtonEnabled(): boolean;
    isPauseVideoButtonEnabled(): boolean;
    isScreenShareButtonEnabled(): boolean;
    isModeButtonEnabled(): boolean;
    getLocalizedStringObject(): Object;
    isAudioToVideoButtonEnabled(): boolean;
    getVirtualBackground(): VirtualBackground;
    isVirtualBackgroundSettingEnabled(): boolean;
    getMainVideoContainerSetting(): MainVideoContainerSetting;
}

declare class CallSettingsBuilder {
    /** @private */ defaultLayout: boolean;
    /** @private */ isAudioOnly: boolean;
    /** @private */ mode: ICallsettings['mode'];
    /** @private */ ShowEndCallButton: boolean;
    /** @private */ ShowMuteAudioButton: boolean;
    /** @private */ ShowPauseVideoButton: boolean;
    /** @private */ ShowScreenShareButton: boolean;
    /** @private */ ShowSwitchModeButton: boolean;
    /** @private */ StartAudioMuted: boolean;
    /** @private */ StartVideoMuted: boolean;
    /** @private */ localizedObject: Object;
    /** @private */ ShowRecordingButton: boolean;
    /** @private */ idleTimeoutPeriod: number;
    /** @private */ StartRecordingOnCallStart: boolean;
    /** @private */ ShowSwitchToVideoCallButton: boolean;
    /** @private */ virtualBackground: VirtualBackground;
    /** @private */ ShowVirtualBackgroundSetting: boolean;
    /** @private */ MainVideoContainerSetting: MainVideoContainerSetting;
    /** @private */ callListener: OngoingCallListener;
    /**
     *
     * @param {boolean} defaultLayout
     * This methods shows/hides the default button layout.
     * If set to true the default button layout will be shown.
     * If set to false the default button layout will be hidden.
     * Default value is true
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    enableDefaultLayout(defaultLayout: boolean): this;
    /**
     *
     * @param {boolean} isAudioOnly
     * This methods sets the type(audio/video) of the call.
     * If set to true, the call will be strictly an audio call.
     * If set to false, the call will be an audio-video call.
     * Default value is false
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    setIsAudioOnlyCall(isAudioOnly: boolean): this;
    /**
     *
     * @param {string} mode
     * This method sets the mode of the call.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    setMode(mode: ICallsettings['mode']): this;
    /**
     *
     * @param {boolean} showEndCallButton
     * This method shows/hides the end call button.
     * If set to true it will display the end call button.
     * If set to false it will hide the end call button.
     * Default value is true.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    showEndCallButton(showEndCallButton: boolean): this;
    /**
     *
     * @param {boolean} showMuteAudioButton
     * This method shows/hides the mute audio button.
     * If set to true it will display the mute audio button.
     * If set to false it will hide the mute audio button.
     * Default value is true.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    showMuteAudioButton(showMuteAudioButton: boolean): this;
    /**
     *
     * @param {boolean} showPauseVideoButton
     * This method shows/hides the pause video button.
     * If set to true it will display the pause video button.
     * If set to false it will hide the pause video button.
     * Default value is true.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    showPauseVideoButton(showPauseVideoButton: boolean): this;
    /**
     *
     * @param {boolean} showScreenShareButton
     * This method shows/hides the screen share button.
     * If set to true it will display the screen share button.
     * If set to false it will hide the screen share button.
     * Default value is true.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    showScreenShareButton(showScreenShareButton: boolean): this;
    /**
     *
     * @param {boolean} showModeButton
     * This method shows/hides the switch mode button.
     * If set to true it will display the switch mode button.
     * If set to false it will hide the switch mode button.
     * Default value is true.
     * @returns
     */
    showModeButton(showModeButton: boolean): this;
    /**
     *
     * @param {Object} localizedStringObject
     * This method will set the localized text in the call screen.
     * @returns
     */
    setLocalizedStringObject(localizedStringObject: Object): this;
    /**
     *
     * @param {boolean} audioMuted
     * This method allows the call to be started with audio muted.
     * If set to true, the call will start with audio muted.
     * Default value is false.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    startWithAudioMuted(audioMuted: boolean): this;
    /**
     *
     * @param {boolean} videoMuted
     * This method allows the call to be started with video muted.
     * If set to true, the call will start with video muted.
     * Default value is false.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    startWithVideoMuted(videoMuted: boolean): this;
    /**
     *
     * @param {boolean} customCSS
     * This method will set the custom CSS of the call screen.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    setCustomCSS(_: string): this;
    /**
     *
     * @param {boolean} showRecordingButton
     * This method shows/hides the recording button.
     * If set to true it will display the recording button.
     * If set to false it will hide the recording button.
     * Default value is false.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    showRecordingButton(showRecordingButton: boolean): this;
    /**
     *
     * @param {number} idleTimeoutPeriod
     * This method sets the idle timeout period for the call.
     * If set and you are the only one in call, the call will end
     * after the idle timeout period, giving you the option to
     * extend the call 60 seconds before the call ends.
     * Default value is 180 seconds.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    setIdleTimeoutPeriod(idleTimeoutPeriod: number): this;
    /**
     *
     * @param {boolean} startRecordingOnCallStart
     * This method starts the recording as soon as the call start.
     * If set to true it will start the recording as soon as the call start.
     * Default value is false.
     * @returns {CallSettingsBuilder} Returns the CallSettingsBuilder instance
     */
    startRecordingOnCallStart(startRecordingOnCallStart: boolean): this;
    /**
     *
     * @param {boolean} showAudioToVideoSwitchButton
     * This method shows/hides the switch to video call button.
     * If set to true, the camera button of a voice peer call asks the other
     * person to switch the call to video.
     * If set to false it will hide the switch to video call button.
     * Default value is false.
     * @deprecated Set the `hideSwitchToVideoCallButton` session setting to
     * `false` with `CometChatCalls.joinSession`.
     * @returns
     */
    showSwitchToVideoCallButton(showAudioToVideoSwitchButton: boolean): this;
    /**
     *
     * @param {VirtualBackground} virtualBackground
     * This method will set the virtual background setting.
     * This methods takes an Object of VirtualBackground Class.
     * @returns
     */
    setVirtualBackground(virtualBackground: VirtualBackground): this;
    /**
     *
     * @param {MainVideoContainerSetting} mainVideoContainerSetting
     * This method can be used to customize the main video container.
     * Only the name label visibility (`setNameLabelParams`) is still honoured;
     * the other container options have no effect.
     * @deprecated Use the `hideParticipantLabel` session setting with
     * `CometChatCalls.joinSession` instead.
     * @returns
     */
    setMainVideoContainerSetting(mainVideoContainerSetting: MainVideoContainerSetting): this;
    /**
     *
     * @param {boolean} showVirtualBackgroundSetting
     * This method shows/hides the virtual background setting button.
     * If set to true it will display the virtual background setting button.
     * If set to false it will hide the virtual background setting button.
     * Default value is true.
     * @returns
     */
    showVirtualBackgroundSetting(showVirtualBackgroundSetting: boolean): this;
    /**
     *
     * @param {OngoingCallListener} callListener
     * This method can be used to subscribe to available callings events
     * @returns
     */
    setCallListener(callListener: OngoingCallListener): this;
    /**
     * This method will return an object of the CallSettings class.
     * @returns {CallSettings} Returns the CallSettings instance
     */
    build(): CallSettings;
}

export declare type CallType = 'audio' | 'video';

declare class CallUser {
    protected uid: string;
    protected name: string;
    protected avatar: string;
    constructor(object: any);
    getUid(): string;
    setUid(uid: string): void;
    getName(): string;
    setName(name: string): void;
    getAvatar(): string;
    setAvatar(avatar: string): void;
    toString(): string;
    static getUserFromJson(object: any): CallUser;
}

declare const CAMERA_FACING: {
    readonly FRONT: "FRONT";
    readonly REAR: "REAR";
};

declare type CameraFacing = ValueOf<typeof CAMERA_FACING>;

declare const CAPTION_LANGUAGES: readonly [{
    readonly code: "en-US";
    readonly label: "English (United States)";
}, {
    readonly code: "de-DE";
    readonly label: "German (Germany)";
}, {
    readonly code: "en-GB";
    readonly label: "English (United Kingdom)";
}, {
    readonly code: "es-ES";
    readonly label: "Spanish (Spain)";
}, {
    readonly code: "fr-FR";
    readonly label: "French (France)";
}, {
    readonly code: "hi-IN";
    readonly label: "Hindi (India)";
}, {
    readonly code: "hu-HU";
    readonly label: "Hungarian (Hungary)";
}, {
    readonly code: "it-IT";
    readonly label: "Italian (Italy)";
}, {
    readonly code: "ja-JP";
    readonly label: "Japanese (Japan)";
}, {
    readonly code: "ko-KR";
    readonly label: "Korean (South Korea)";
}, {
    readonly code: "lt-LT";
    readonly label: "Lithuanian (Lithuania)";
}, {
    readonly code: "ms-MY";
    readonly label: "Malay (Malaysia)";
}, {
    readonly code: "nl-NL";
    readonly label: "Dutch (Netherlands)";
}, {
    readonly code: "pt-PT";
    readonly label: "Portuguese (Portugal)";
}, {
    readonly code: "ru-RU";
    readonly label: "Russian (Russia)";
}, {
    readonly code: "sv-SE";
    readonly label: "Swedish (Sweden)";
}, {
    readonly code: "tr-TR";
    readonly label: "Turkish (Turkey)";
}, {
    readonly code: "zh";
    readonly label: "Chinese Mandarin (Simplified, China)";
}, {
    readonly code: "zh-TW";
    readonly label: "Chinese Mandarin (Traditional, Taiwan)";
}];

declare type CaptionLanguageCode = (typeof CAPTION_LANGUAGES)[number]['code'] | (string & {});

declare interface CometChatAPIException extends Error {
    readonly name: 'COMET_CHAT_API_ERROR' | 'NETWORK_ERROR' | 'VALIDATION_ERROR' | 'BAD_RESPONSE' | 'UNKNOWN_ERROR';
    readonly details?: unknown;
    readonly timestamp: number;
}

export declare class CometChatCalls extends SessionMethods {
    private static callsUser;
    private static callsUserStorage;
    private static chatUser;
    private static lastSeenUid;
    private static isInitialized;
    private static loginInProgress;
    private static appSettings;
    private static loginListeners;
    /** How a `CallSession` performs its joins (see `CallSession.join`). */
    private static readonly sessionDriver;
    /**
     * The one session object of the SDK (see `CallSession`): it always
     * describes the live session, and is what `connect()` / `initiateCall()`
     * hand back and `getActiveSession()` reports.
     */
    private static readonly session;
    static constants: {
        LAYOUT: {
            readonly TILE: "TILE";
            readonly SIDEBAR: "SIDEBAR";
            readonly SPOTLIGHT: "SPOTLIGHT";
        };
        TYPE: {
            readonly VOICE: "VOICE";
            readonly VIDEO: "VIDEO";
        };
        CAMERA_FACING: {
            readonly FRONT: "FRONT";
            readonly REAR: "REAR";
        };
    };
    static CallLogRequestBuilder: typeof CallLogRequestBuilder;
    static TranscriptRequestBuilder: typeof TranscriptRequestBuilder;
    static CallLog: typeof CallLog;
    /** @deprecated */
    static MainVideoContainerSetting: typeof MainVideoContainerSetting;
    /** @deprecated */
    static CallSettings: typeof CallSettings;
    /**
     * @deprecated Use CometChatCalls.init passing object directly.
     */
    static CallAppSettingsBuilder: typeof CallAppSettingsBuilder;
    /**
     * @deprecated Use CometChatCalls.joinSession passing object directly.
     */
    static CallSettingsBuilder: typeof CallSettingsBuilder;
    /**
     * @deprecated Use CometChatCalls.addEventListener
     */
    static OngoingCallListener: typeof OngoingCallListener;
    static init(appSettings: CallAppSettings_2 | CallAppSettings): Promise<{
        readonly success: false;
        readonly error: {
            readonly name: "VALIDATION_ERROR";
            readonly message: `Invalid app settings: ${string}`;
            readonly timestamp: number;
        };
    } | {
        readonly success: true;
        readonly error: null;
    }>;
    /**
     * Shared tail of {@link init} / {@link initFromSettings}. Both entry points validate
     */
    private static finalizeInit;
    private static resolveUser;
    private static withUserDefaults;
    /**
     * Initializes the CometChat Calls SDK from a `cometchat-settings.json` object.
     * Parallels the Chat SDK's `initFromSettings` (file-based init for skills-driven
     * integrations): it maps the shared settings shape onto the Calls SDK's own
     * `CallAppSettings` and then performs exactly the same work as {@link init}.
     * @param settings - Parsed `cometchat-settings.json` object.
     * @returns An object indicating success or failure with error details.
     */
    static initFromSettings(settings: CometChatSettings): Promise<{
        readonly success: false;
        readonly error: {
            readonly name: "VALIDATION_ERROR";
            readonly message: `Invalid app settings: ${string}`;
            readonly timestamp: number;
        };
    } | {
        readonly success: true;
        readonly error: null;
    }>;
    static login(uid: string, authKey?: string): Promise<User_2>;
    static loginWithAuthToken(authToken: string): Promise<User_2>;
    /**
     * Logs out the user logged in with `login()` / `loginWithAuthToken()`. A
     * user logged in through the Chat SDK stays logged in: log it out with the
     * Chat SDK.
     */
    static logout(): Promise<string>;
    static getLoggedInUser(): User_2 | null;
    static getUserAuthToken(): string | null;
    static isUserLoggedIn(): boolean;
    static addLoginListener(listenerId: string, listener: LoginListener): void;
    static removeLoginListener(listenerId: string): void;
    static generateToken(sessionId: string, authToken?: string): Promise<{
        token: string;
    }>;
    /**
     * The request behind {@link generateToken}. With `includeSettings` the
     * backend also verifies the token inline and returns the verification
     * response next to it (read it with `parseInlineVerifiedToken`), which
     * saves {@link connect} / {@link initiateCall} the verification round trip.
     */
    private static requestCallToken;
    /**
     * Initiates a call: creates it on the server, delivers the "call
     * initiated" message to the receiver and starts
     * {@link connect | preparing} the new session so the join is near-instant
     * when the receiver accepts. The initiate call response already carries
     * the caller's call token, verified inline, so unlike {@link connect} no
     * token request is made. Requires a logged-in user
     * ({@link login} / {@link loginWithAuthToken}) — the requests are
     * authenticated with their auth token.
     *
     * Resolves as soon as the call exists and its prepare is in flight; it
     * does **not** wait for the prepare to settle, so the outgoing-call UI
     * gets `data.sessionId` without paying for the connection and the
     * conference join. `data.session` comes back with
     * `prepareStatus: 'pending'`: await `data.session.settled` (or read
     * `prepareStatus` / `error` later) for the outcome. Calling
     * `data.session.join(container)` while the prepare is still in flight is
     * fine — it waits for it.
     *
     * The returned promise never rejects: failures come back as `error` — `USER_NOT_LOGGED_IN`
     * when nobody is logged in, `SESSION_ALREADY_ACTIVE` while a session is
     * joined (no call is created), otherwise the validation / network / API
     * failure of the request. A prepare failure after the call was created
     * is **not** an `error` (the receiver is already
     * ringing): it surfaces on `data.session.prepareStatus` / `.error`
     * instead, and `data.sessionId` stays available e.g. to
     * {@link endCall | cancel} the call.
     *
     * @param receiver - UID of the user to call — or, with
     * `receiverType: 'group'`, GUID of the group.
     * @param options - `type` defaults to `'video'`, `receiverType` to
     * `'user'`; `sessionSettings` configure the prepared session.
     * @returns The created call; join it with `data.session.join(container)`
     * once the receiver accepts.
     */
    static initiateCall(receiver: string, options?: InitiateCallOptions): Promise<Result<InitiatedCall, InitiateCallException>>;
    /**
     * Ends a call: updates it on the server and delivers the corresponding
     * "call rejected" / "call cancelled" / "call busy" / "call unanswered"
     * message to the other party. Requires a logged-in user ({@link login} /
     * {@link loginWithAuthToken}) — the request is authenticated with their
     * auth token.
     *
     * When the live session ({@link getActiveSession}) is the call being
     * ended — the caller cancelling the call {@link initiateCall} is still
     * preparing, or the receiver declining a ringing call they pre-prepared
     * with {@link connect} — it is torn down first, exactly as
     * {@link leaveSession} would: a prepare still in flight settles
     * `cancelled` on the session object, and `onConnectionClosed` fires. The
     * teardown happens before the request and regardless of its
     * outcome: the local session goes whether or not the server accepts the
     * update. A live session for any *other* call — declining an incoming
     * call `'busy'` mid-call, say — is left untouched, and with no live
     * session (the usual receiver decline) nothing is torn down.
     *
     * A session already in the room tells the other participants how the call
     * ended instead (a `cc-calls-internal-event` carrying `status`, sent right
     * before the teardown), and no request is made. Should that send fail,
     * the request is made as usual.
     *
     * Never rejects: failures come back as `error` — `USER_NOT_LOGGED_IN`
     * when nobody is logged in, otherwise the validation / network / API
     * failure of the request.
     *
     * @param sessionId - Session ID of the call to end (from
     * {@link initiateCall} or the incoming call message).
     * @param status - `'rejected'` (default) or `'busy'` when the receiver
     * declines an incoming call; `'cancelled'` when the caller withdraws
     * their own outgoing call, or `'unanswered'` when the caller gives up on
     * it after ringing with no answer.
     * @returns No data: `{ data: undefined, error: null }` once the call is
     * ended.
     */
    static endCall(sessionId: string, status?: EndCallStatus): Promise<Result<void, EndCallException>>;
    private static getBaseURL;
    /**
     * SDK-identification telemetry chokepoint. Fire-and-forget, deduped, non-fatal.
     * Called from login success AND init()-session-restore. Sends `/user_sessions`
     * ONLY when the Chat SDK is absent (it otherwise handles this telemetry itself).
     * Never awaited on the happy path; never throws.
     */
    private static reportSdkIdentification;
    private static loginWithUID;
    private static authenticateWithToken;
    private static logoutInternal;
    private static retireLegacyUser;
    private static deleteMe;
    private static callGenerateTokenAPI;
    private static callVerifyTokenAPI;
    private static setCallsUser;
    private static generateDeviceId;
    private static createError;
    private static notifyLoginSuccess;
    private static notifyLoginFailure;
    private static notifyLogoutSuccess;
    private static notifyLogoutFailure;
    static addEventListener<K extends keyof WebSDKEvents>(eventType: K, listener: WebSDKEvents[K], options?: {
        signal?: AbortSignal;
    }): () => void;
    /**
     * @deprecated Use CometChatCalls.joinSession instead.
     */
    static startSession(callToken: string, callSettings: CallSettings, container: HTMLElement): Promise<Result<void, JoinSessionException>>;
    private static _connectToRoom;
    /**
     * Prepares the session `sessionId` ahead of time (e.g. while the user is on
     * a lobby / device-check screen) so that the actual join is near-instant,
     * and returns the {@link CallSession} object that owns it. Requires a
     * logged-in user ({@link login} / {@link loginWithAuthToken}): the call
     * token of the session is generated internally with their auth token (as
     * {@link generateToken} does) and kept on the object as
     * `session.callToken`, next to `session.sessionId`.
     *
     * Prepare is **signalling only**: it verifies the token, opens the
     * connection and joins the conference in a *prepared* state. It does **not**
     * create audio/video tracks (no permission prompt), does not mount the UI,
     * and does not count as "joined": `onSessionJoined` does not fire, other
     * participants do not see the user, the session timer does not run. While
     * prepared, only terminal events can fire (`onConnectionFailed` for a fatal
     * error, `onConnectionClosed` when the prepared session is torn down).
     *
     * `sessionSettings` are **frozen** at prepare: this is the only
     * configuration point of a prepared session. To change mic/camera state
     * from the lobby use `session.muteAudio()` / `unmuteAudio()` /
     * `pauseVideo()` / `resumeVideo()` — they only flip the intent and take
     * effect when the tracks are created at the actual join.
     *
     * A prepared session that is not joined within 5 minutes is torn down and
     * `onConnectionClosed` fires.
     *
     * Rejects when the session could not be prepared: with a
     * `{ errorCode, errorDescription }` exception for a missing / blank
     * `sessionId` (`ERROR_SESSION_ID_MISSING`), no logged-in user
     * (`ERROR_USER_NOT_LOGGED_IN`) and a failed token generation, and with the
     * `{ name, message }` `PrepareSessionException` for everything from the
     * token onwards — a token verification, connection or conference failure,
     * or `SESSION_ALREADY_ACTIVE` while a session is joined. The same exception
     * is left on `session.error` (`prepareStatus: 'failed'`), and
     * `session.join(container)` still works: it performs a normal direct join
     * with these settings.
     *
     * @param sessionId - Session ID of the call to prepare — the ID
     * {@link initiateCall} returned, or the one carried by the incoming call
     * message.
     * @param sessionSettings - Configuration of the prepared session, frozen
     * at prepare (see above).
     * @returns Once the prepare has settled, the session object — the SDK's
     * one `CallSession`, which always describes the live session:
     * `session.prepareStatus` is `'prepared'` (join with
     * `session.join(container)`) or `'cancelled'` (`leaveSession()` /
     * `session.leave()` was called meanwhile, or a later `connect()` for
     * another session superseded this one — the object then describes that
     * session).
     *
     * Calling this again with the same session ID while it is preparing /
     * prepared waits for that prepare and generates no second token — the
     * prepared session is left exactly as it is. A different session ID
     * silently tears it down and prepares the new one.
     */
    static connect(sessionId: string, sessionSettings?: SessionSettings): Promise<CallSession>;
    /**
     * What `connect()` resolves with once the prepare has settled: the session
     * object, or the prepare failure as a rejection.
     */
    private static settledSession;
    /**
     * The {@link CallSession} of the live session — the very object
     * {@link connect} / {@link initiateCall} handed out, for apps that would
     * rather ask the SDK than carry the reference around. Its `sessionId` says
     * which session it is. It is the SDK's one session object, so it also
     * describes a session joined directly with {@link joinSession}, exactly as
     * on Android and iOS.
     *
     * `null` when no session is live — none was ever prepared or joined, the
     * session ended, or its prepare failed / was cancelled — the same condition
     * as `session.isSessionActive() === false`. A returned object is always
     * safe to act on.
     */
    static getActiveSession(): CallSession | null;
    /**
     * The prepare behind {@link connect} and {@link initiateCall}: the phase
     * guards and the idempotency / supersede bookkeeping of D11, then the
     * session object pointed at the new prepare *from before the token exists*
     * (CANCEL_CONNECT_DESIGN D2) — the token generation and verification are
     * registered with the core as the pending join, so `leaveSession()` /
     * `endSessionForAll()` cancel them and the remaining steps are skipped.
     * Every step after an await checks it is still the current prepare, so a
     * `connect()` superseded meanwhile stops where it is.
     *
     * Resolves once the token is minted (or its generation failed / was
     * cancelled) with the prepare in flight — *before* it has settled —
     * with the promise of *this* prepare's outcome. `error` is what stops
     * `connect()`: `SESSION_ALREADY_ACTIVE` (the object is untouched), the
     * token generation failure as thrown (the prepare is settled
     * `TOKEN_GENERATION_FAILED`) or a blank minted token (`VALIDATION_ERROR`).
     * {@link initiateCall} ignores it and hands the object back as is.
     *
     * `mintToken` resolves with a token that is already verified:
     * {@link connect} requests it with `includeSettings: true`,
     * {@link initiateCall} hands back the initiate call response, which
     * carries it. Either way the prepare runs on the verification response
     * that comes with the token; a response without it fails the prepare
     * (`BAD_RESPONSE`).
     */
    private static beginPrepare;
    /**
     * Runs the core prepare on the token verified inline by the token request
     * (a verification failure fails the prepare); always settles the prepare —
     * `connect()` and `session.join()` await it, so an unexpected throw has to
     * become a failed outcome rather than a promise that never resolves.
     */
    private static runPrepare;
    /**
     * Joins a session directly — verify the token, connect, apply
     * `sessionSettings` — and mounts the call UI into `container`.
     *
     * This is the join *without* a prior `connect()`. While a session is
     * prepared (or preparing) this returns `SESSION_ALREADY_PREPARED`: join it
     * with `session.join(container)`, or cancel it with `session.leave()`
     * first. `sessionSettings` are required (`SESSION_SETTINGS_REQUIRED`).
     * The session object ({@link getActiveSession}) describes the joined
     * session from here on, as on Android and iOS.
     */
    static joinSession(callToken: string, sessionSettings: SessionSettings, container: HTMLElement): Promise<Result<void, JoinSessionException>>;
    /**
     * The direct join shared by {@link joinSession} and the dead-prepare
     * fallback of `CallSession.join()`.
     */
    private static directJoin;
    /**
     * Leaves the current session, whoever owns it. While a session is merely
     * prepared this cancels the prepare: `onSessionLeft` does not fire,
     * `onConnectionClosed` does and the session object's `prepareStatus`
     * becomes `cancelled`. Same as `session.leave()` on the object returned by
     * `connect()`.
     */
    static leaveSession(): Promise<void>;
    static getAudioInputDevices(): AudioInputDevice[];
    static getVideoInputDevices(): VideoInputDevice[];
    static getAudioOutputDevices(): AudioOutputDevice[];
    static getCurrentAudioInputDevice(): AudioInputDevice | undefined;
    static getCurrentVideoInputDevice(): VideoInputDevice | undefined;
    static getCurrentAudioOutputDevice(): AudioOutputDevice | undefined;
}

declare namespace CometChatCallsDefault {
    export {
        PrepareSessionException,
        PrepareSessionStatus,
        PrepareStatus,
        CometChatCalls
    }
}
export default CometChatCallsDefault;

declare class CometChatCallsException {
    code?: ErrorModel['code'];
    name?: ErrorModel['name'];
    message?: ErrorModel['message'];
    details?: ErrorModel['details'];
    constructor(errorModel: ErrorModel);
}

declare interface CometChatException {
    errorCode: string;
    errorDescription: string;
    message?: string;
}

declare interface CometChatSettings {
    appId: string;
    region: string;
    credentials?: {
        authKey?: string;
    };
    callsSDK?: {
        adminHost?: string | null;
        clientHost?: string | null;
        host?: string | null;
        storageMode?: StorageMode | null;
    };
    chatSDK?: Record<string, unknown>;
    uiKit?: Record<string, unknown>;
}

/**
 * Configuration that applies on both web and mobile platforms.
 */
declare type ConfigStateBoth = {
    /**
     * Lets either person in a voice (`sessionType: 'VOICE'`) peer call
     * (`isPeerCall: true`) ask the other to turn on video. When the other
     * person accepts, the call becomes a video call for both of them. The
     * button shows only when the peer supports the switch too: a v5 peer needs
     * this setting set to `false`, and a v4 peer is supported. Ignored in every
     * other call.
     *
     * Accepting opens the camera, so the app needs camera permission. An iOS
     * app also needs `NSCameraUsageDescription` in its `Info.plist`, or iOS ends
     * the app when the camera opens.
     *
     * @default true
     */
    hideSwitchToVideoCallButton: boolean;
    /**
     * How the switch to video runs when `hideSwitchToVideoCallButton` is
     * `false`:
     * - `'v2'` — the requester confirms with a camera preview, the receiver
     *   answers in a sheet with a preview, a request times out after 30
     *   seconds, and both people see a notice with the outcome.
     * - `'v1'` — like the v4 SDK. The request goes at once, with no confirm
     *   step and no camera preview. It waits for an answer with no timeout,
     *   and neither person sees an outcome notice.
     *
     * Both versions use the same messages, so either one works with the other
     * and with a v4 peer.
     *
     * @default 'v2'
     */
    switchToVideoVersion: SwitchToVideoVersion;
    /**
     * Whether the call starts as an audio-only (`'VOICE'`) call or a video
     * (`'VIDEO'`) call. In a voice call no camera is acquired and no video
     * tiles are shown.
     *
     * @default 'VIDEO'
     */
    sessionType: SessionType;
    /**
     * The arrangement used to display participant video tiles:
     * - `'TILE'` — an equal grid of all participants.
     * - `'SIDEBAR'` — one main participant with the rest in a side strip.
     * - `'SPOTLIGHT'` — a single full-screen participant with the local user
     *   shown in a small picture-in-picture tile.
     *
     * @default 'TILE'
     */
    layout: Layout;
    /**
     * The corner where the small picture-in-picture tile starts when `layout`
     * is `'SPOTLIGHT'`: `'TOP_LEFT'`, `'TOP_RIGHT'`, `'BOTTOM_LEFT'` or
     * `'BOTTOM_RIGHT'`. When `enableSpotlightDrag` is on, the user can still
     * drag the tile, and it snaps to the nearest corner when released.
     *
     * @default 'BOTTOM_RIGHT'
     */
    spotlightTilePosition: SpotlightTilePosition;
    /**
     * Which camera to use when the call starts: `'FRONT'` (selfie) or `'REAR'`
     * (back). Primarily relevant on mobile devices with multiple cameras; the
     * user can still switch afterwards.
     *
     * @default undefined — uses the SDK's current camera (front by default)
     */
    initialCameraFacing?: CameraFacing;
    /**
     * Automatically starts recording the session as soon as the call begins,
     * without the user pressing the record button. Recording must be enabled
     * for your app for this to take effect.
     *
     * @default false
     */
    autoStartRecording: boolean;
    /**
     * Automatically starts live transcription as soon as the call begins,
     * without the user pressing the transcription button. Transcription must
     * be enabled for your app for this to take effect.
     *
     * @default false
     */
    autoStartTranscription: boolean;
    /**
     * Hides the recording button from the call controls, preventing the user
     * from manually starting or stopping recording from within the SDK UI.
     *
     * @default true
     */
    hideRecordingButton: boolean;
    /**
     * Hides the streaming button from the call controls, preventing the user
     * from manually starting or stopping a live stream from within the SDK UI.
     *
     * @default true
     */
    hideStreamingButton: boolean;
    /**
     * The RTMP URL to stream to when the user starts a live stream from the
     * call controls. When set, pressing the start-streaming button skips the
     * confirmation dialog (which normally asks for a URL and key) and starts
     * streaming to this URL immediately.
     *
     * @default undefined — the user is asked for a URL when starting a stream
     */
    streamUrl?: string;
    /**
     * The stream key sent along with `streamUrl` when a live stream is
     * started. Ignored when `streamUrl` is not set.
     *
     * @default undefined
     */
    streamKey?: string;
    /**
     * Hides the entire bottom control bar (mic, camera, leave, and every other
     * call control). Useful when the host app provides its own controls.
     *
     * @default false
     */
    hideControlPanel: boolean;
    /**
     * Hides the "leave call" button from the call controls. The host app is
     * then responsible for providing its own way to leave the session.
     *
     * @default false
     */
    hideLeaveSessionButton: boolean;
    /**
     * Hides the top header bar of the call UI (which shows the call title,
     * session timer, and similar information).
     *
     * @default false
     */
    hideHeaderPanel: boolean;
    /**
     * Hides the "raise hand" button from the call controls.
     *
     * @default false
     */
    hideRaiseHandButton: boolean;
    /**
     * Hides the "share / invite" button that lets the user invite others to
     * join the call.
     *
     * @default true
     */
    hideShareInviteButton: boolean;
    /**
     * Hides the layout-switcher button, preventing the user from changing
     * between the tile, sidebar, and spotlight layouts at runtime.
     *
     * @default false
     */
    hideChangeLayoutButton: boolean;
    /**
     * Hides the microphone mute/unmute button from the call controls.
     *
     * @default false
     */
    hideToggleAudioButton: boolean;
    /**
     * Hides the camera on/off button from the call controls.
     *
     * @default false
     */
    hideToggleVideoButton: boolean;
    /**
     * Hides the button that opens the participant list panel.
     *
     * @default false
     */
    hideParticipantListButton: boolean;
    /**
     * Hides the in-call chat button.
     *
     * @default true
     */
    hideChatButton: boolean;
    /**
     * Hides the elapsed-time timer that shows how long the call has been
     * running.
     *
     * @default false
     */
    hideSessionTimer: boolean;
    /**
     * Hides the network-quality indicator that reflects each participant's
     * connection strength.
     *
     * @default true
     */
    hideNetworkIndicator: boolean;
    /**
     * Hides the label shown on every participant's video tile: the pill with
     * the participant's name and their mic / speaking / raised-hand /
     * screen-share icon. The participant list is unaffected.
     *
     * @default false
     */
    hideParticipantLabel: boolean;
    /**
     * Hides the "recording in progress" badge shown while the session is being
     * recorded. The recording itself is unaffected.
     *
     * @default false
     */
    hideRecordingStatusIndicator: boolean;
    /**
     * Hides the "streaming live" badge shown while the session is being
     * streamed. The stream itself is unaffected.
     *
     * @default false
     */
    hideStreamingStatusIndicator: boolean;
    /**
     * Hides the button that switches between the front and rear cameras.
     * Mainly relevant on mobile devices with more than one camera.
     *
     * @default false
     */
    hideSwitchCameraButton: boolean;
    /**
     * Hides the closed-caption button that lets the user show or hide live
     * captions on screen. Even when set to `false`, the button only appears
     * while transcription is running, since captions are produced from the
     * live transcript.
     *
     * @default true
     */
    hideClosedCaptionButton: boolean;
    /**
     * Hides the transcription button from the call controls, preventing the
     * user from manually starting or stopping live transcription from within
     * the SDK UI.
     *
     * @default true
     */
    hideTranscriptionButton: boolean;
    /**
     * The currently selected caption/transcription language code (e.g.
     * `en-US`). Selected from the closed-caption settings dropdown.
     */
    captionLanguage: CaptionLanguageCode;
    /**
     * Enables the per-participant context menu — opened by right-clicking (web)
     * or long-pressing (mobile) a participant's tile — that exposes actions such
     * as pinning a participant.
     *
     * Note: this menu is automatically unavailable in the `'SPOTLIGHT'` and
     * picture-in-picture layouts regardless of this setting.
     *
     * @default true
     */
    enableParticipantContextMenu: boolean;
    /**
     * The display name to show for the local user in the call (participant
     * tiles, participant list, etc.). When left empty, the name associated with
     * the logged-in user is used.
     *
     * @default '' — falls back to the logged-in user's name
     */
    displayName: string;
    /**
     * Joins the call with the microphone muted. The user can unmute manually
     * afterwards (unless the toggle-audio button is hidden).
     *
     * @default false
     */
    startAudioMuted: boolean;
    /**
     * Joins the call with the camera off. The user can turn the camera on
     * manually afterwards (unless the toggle-video button is hidden).
     *
     * @default false
     */
    startVideoPaused: boolean;
    /**
     * Title text shown in the call's header panel (for example, the meeting or
     * room name).
     *
     * @default '' — no title shown
     */
    title: string;
    /**
     * How long, in milliseconds, the local user may remain alone in the call
     * (no other participants) before an "are you still there?" idle prompt is
     * shown. The countdown only runs while you are the only participant.
     *
     * @default 60000 — 60 seconds
     */
    idleTimeoutPeriodBeforePrompt: number;
    /**
     * How long, in milliseconds, the idle prompt stays on screen waiting for a
     * response before the SDK automatically leaves the call on the user's behalf.
     *
     * @default 180000 — 3 minutes
     */
    idleTimeoutPeriodAfterPrompt: number;
    /**
     * Allows the user to drag the local picture-in-picture tile to reposition
     * it. Only applies when `layout` is `'SPOTLIGHT'`.
     *
     * @default true
     */
    enableSpotlightDrag: boolean;
    /**
     * Marks this as a one-to-one (peer) call. In a peer call, when one
     * participant leaves the session ends for everyone rather than continuing
     * without them (unless `forceLeave` is passed when leaving). The remote
     * peer's connectivity is also watched: if no remote stats arrive for 10
     * seconds onRemoteConnectionLost is published, and
     * onRemoteConnectionRestored once they resume.
     *
     * @default false
     */
    isPeerCall: boolean;
    /**
     * Enables the in-call toast notifications surfaced by the SDK (for example
     * "X joined the call" or error messages). Set to `false` to suppress all
     * SDK toasts.
     *
     * @default true
     */
    enableNotifications: boolean;
    /**
     * @unstable This API may change or be removed in a future release.
     * When enabled in a voice call (`sessionType: 'VOICE'`), the SDK renders
     * no visible UI at all — no controls, header, modals, or toast
     * notifications — while the call connection, media, and events continue
     * to work normally. Remote participants' audio keeps playing. The host
     * app is responsible for providing its own UI, including reacting to
     * session end (the SDK's "session has ended" view and the idle-timeout
     * prompt/auto-leave are not shown in this mode).
     *
     * Only supported in voice calls: for video calls (`sessionType:
     * 'VIDEO'`) the flag is ignored with a console warning and the default
     * UI is rendered.
     *
     * @default false
     */
    unstable_headlessMode: boolean;
};

/**
 * Configuration that only applies on the web platform.
 * These options are ignored on mobile.
 */
declare type ConfigStateWeb = {
    /**
     * Applies background-noise suppression to the local microphone so that
     * keyboard clicks, fans, and other ambient sounds are filtered out before
     * your audio is sent to other participants.
     *
     * @default false
     */
    enableNoiseReduction: boolean;
    /**
     * The `deviceId` of the microphone to capture audio from when the call
     * starts. Use this to pre-select a specific input device instead of the
     * system default. Device IDs come from the browser's
     * `navigator.mediaDevices.enumerateDevices()`.
     *
     * @default undefined — uses the system default microphone
     */
    audioInputDeviceId?: string;
    /**
     * The `deviceId` of the speaker / output device used to play remote
     * participants' audio. Use this to pre-select a specific output device
     * instead of the system default.
     *
     * @default undefined — uses the system default speaker
     */
    audioOutputDeviceId?: string;
    /**
     * The `deviceId` of the camera to capture video from when the call starts.
     * Use this to pre-select a specific camera instead of the system default.
     *
     * @default undefined — uses the system default camera
     */
    videoInputDeviceId?: string;
    /**
     * Hides the screen-sharing button from the call controls, preventing the
     * user from starting a screen share from within the SDK UI.
     *
     * @default false
     */
    hideScreenSharingButton: boolean;
    /**
     * Lets the user share tab or system audio with their screen share. The
     * audio is mixed into their microphone audio so every participant hears
     * it. Desktop Chromium browsers only (Chrome, Edge, Opera, Brave); other
     * browsers share the screen without audio. Set to `false` to never share
     * screen audio.
     *
     * @default true
     */
    enableScreenShareAudio: boolean;
    /**
     * Hides the virtual-background button from the call controls, preventing the
     * user from blurring or replacing their camera background from within the
     * SDK UI.
     *
     * @default false
     */
    hideVirtualBackgroundButton: boolean;
    /**
     * Virtual background engine settings. Lets you opt in to the V2 engine
     * (`enableV2`) and point the SDK at self-hosted assets (`assetsBaseUrl`).
     * See {@link VirtualBackgroundConfig}.
     *
     * @default undefined — V1 engine, assets from the CometChat CDN
     */
    virtualBackground?: VirtualBackgroundConfig;
};

declare type ConnectionError = {
    name: string;
    message?: string;
    details?: Record<string, unknown>;
    recoverable?: boolean;
};

/**
 * The built-in CometChat images, shown in the picker when the session
 * settings don't pass `images`. Kept in its own leaf module (no other
 * runtime imports) so it can be pulled in — by the store, the v4
 * compatibility layer, or a test — without the rest of the virtual
 * background engine.
 *
 * Exported publicly and shared by every session, so both the array and its
 * entries are frozen: a consumer can spread it into their own `images` list
 * but can't change the defaults for the whole page.
 */
export declare const DEFAULT_VIRTUAL_BACKGROUND_IMAGES: ReadonlyArray<Readonly<VirtualBackgroundImage>>;

/**
 * `endCall` error: `USER_NOT_LOGGED_IN` when no user is logged in,
 * otherwise the validation / network / API failure of the request.
 */
export declare type EndCallException = CometChatAPIException | {
    name: 'USER_NOT_LOGGED_IN';
    message: string;
    timestamp: number;
};

/**
 * Terminal status set on a call by `CometChatCalls.endCall`:
 * `'rejected'` / `'busy'` when the receiver declines an incoming call,
 * `'cancelled'` when the caller withdraws their own outgoing call,
 * `'unanswered'` when the caller gives up on it after ringing with no answer.
 */
export declare type EndCallStatus = 'rejected' | 'cancelled' | 'busy' | 'unanswered';

/**
 *
 *
 * @export
 * @interface ErrorModel
 */
declare interface ErrorModel {
    code?: string | number;
    name?: string;
    message?: string;
    details?: string;
}

declare const EVENT_LISTENER_METHODS: {
    readonly SessionStatusListener: {
        readonly onConnected: "onConnected";
        readonly onSessionJoined: "onSessionJoined";
        readonly onSessionLeft: "onSessionLeft";
        readonly onConnectionLost: "onConnectionLost";
        readonly onConnectionRestored: "onConnectionRestored";
        readonly onRemoteConnectionLost: "onRemoteConnectionLost";
        readonly onRemoteConnectionRestored: "onRemoteConnectionRestored";
        readonly onConnectionClosed: "onConnectionClosed";
        readonly onConnectionFailed: "onConnectionFailed";
        readonly onSessionTimedOut: "onSessionTimedOut";
    };
    readonly MediaEventsListener: {
        readonly onAudioMuted: "onAudioMuted";
        readonly onAudioUnMuted: "onAudioUnMuted";
        readonly onVideoPaused: "onVideoPaused";
        readonly onVideoResumed: "onVideoResumed";
        readonly onRecordingStarted: "onRecordingStarted";
        readonly onRecordingStopped: "onRecordingStopped";
        readonly onStreamingStarted: "onStreamingStarted";
        readonly onStreamingStopped: "onStreamingStopped";
        readonly onScreenShareStarted: "onScreenShareStarted";
        readonly onScreenShareStopped: "onScreenShareStopped";
        readonly onCallSwitchedToVideo: "onCallSwitchedToVideo";
    };
    readonly ParticipantEventsListner: {
        readonly onParticipantConnected: "onParticipantConnected";
        readonly onParticipantJoined: "onParticipantJoined";
        readonly onParticipantLeft: "onParticipantLeft";
        readonly onParticipantAudioMuted: "onParticipantAudioMuted";
        readonly onParticipantAudioUnmuted: "onParticipantAudioUnmuted";
        readonly onParticipantVideoPaused: "onParticipantVideoPaused";
        readonly onParticipantVideoResumed: "onParticipantVideoResumed";
        readonly onParticipantHandRaised: "onParticipantHandRaised";
        readonly onParticipantHandLowered: "onParticipantHandLowered";
        readonly onParticipantStartedScreenShare: "onParticipantStartedScreenShare";
        readonly onParticipantStoppedScreenShare: "onParticipantStoppedScreenShare";
        readonly onParticipantStartedRecording: "onParticipantStartedRecording";
        readonly onParticipantStoppedRecording: "onParticipantStoppedRecording";
        readonly onParticipantStartedStreaming: "onParticipantStartedStreaming";
        readonly onParticipantStoppedStreaming: "onParticipantStoppedStreaming";
        readonly onDominantSpeakerChanged: "onDominantSpeakerChanged";
        readonly onParticipantListChanged: "onParticipantListChanged";
    };
    readonly ButtonClickListener: {
        readonly onLeaveSessionButtonClicked: "onLeaveSessionButtonClicked";
        readonly onRaiseHandButtonClicked: "onRaiseHandButtonClicked";
        readonly onShareInviteButtonClicked: "onShareInviteButtonClicked";
        readonly onChangeLayoutButtonClicked: "onChangeLayoutButtonClicked";
        readonly onParticipantListButtonClicked: "onParticipantListButtonClicked";
        readonly onToggleAudioButtonClicked: "onToggleAudioButtonClicked";
        readonly onToggleVideoButtonClicked: "onToggleVideoButtonClicked";
        readonly onRecordingToggleButtonClicked: "onRecordingToggleButtonClicked";
        readonly onScreenShareButtonClicked: "onScreenShareButtonClicked";
        readonly onChatButtonClicked: "onChatButtonClicked";
    };
    readonly CallLayoutListener: {
        readonly onCallLayoutChanged: "onCallLayoutChanged";
        readonly onParticipantListVisible: "onParticipantListVisible";
        readonly onParticipantListHidden: "onParticipantListHidden";
    };
};

declare type Fn = (...args: never[]) => unknown;

declare type Host = _TDomain | Omit<string, _TDomain>;

declare type HumanParticipant = v.InferInput<typeof HumanParticipantSchema>;

declare const HumanParticipantSchema: v.ObjectSchema<{
    readonly name: v.StringSchema<undefined>;
    readonly pid: v.StringSchema<undefined>;
    readonly ruid: v.StringSchema<undefined>;
    readonly role: v.PicklistSchema<("moderator" | "none")[], undefined>;
    readonly uid: v.OptionalSchema<v.StringSchema<undefined>, undefined>;
    readonly avatar: v.OptionalSchema<v.StringSchema<undefined>, undefined>;
    readonly isLocal: v.BooleanSchema<undefined>;
    readonly sources: v.OptionalSchema<v.MapSchema<v.UnionSchema<[v.LiteralSchema<"video", undefined>, v.LiteralSchema<"audio", undefined>], undefined>, v.MapSchema<v.StringSchema<undefined>, v.AnySchema, undefined>, undefined>, undefined>;
    readonly type: v.LiteralSchema<"human", undefined>;
}, undefined>;

declare interface IAVDevice {
    deviceId: string;
    kind: string;
    label: string;
    groupId: string;
}

declare interface ICallEventsData {
    onUserJoined: User;
    onUserLeft: User;
    onUserUnMuted: User;
    onUserMuted: {
        muted: {
            name: string;
            avatar?: string;
            isVideoMuted: boolean;
            isAudioMuted: boolean;
            uid: string;
            joinedAt: string;
        };
        mutedBy: {
            name: string;
            avatar?: string;
            isAudioMuted: boolean;
            isVideoMuted: boolean;
            uid: string;
            joinedAt: string;
        };
    };
    onUserListUpdated: Array<User>;
    onScreenShareStarted: {};
    onScreenShareStopped: {};
    onRecordingStarted: {
        user: Pick<IUserWithExtraData, 'name' | 'uid'>;
    };
    onMediaDeviceListUpdated: {
        videoInputDevices: IAVDevice[];
        audioInputDevices: IAVDevice[];
        audioOutputDevices: IAVDevice[];
    };
    onCallEnded: {};
    onSessionTimeout: {};
    onCallSwitchedToVideo: {
        sessionId: string;
        initiator: {
            name: string;
            avatar?: string;
            isVideoMuted: boolean;
            isAudioMuted: boolean;
            uid: string;
            joinedAt: string;
        };
        responder: {
            name: string;
            avatar?: string;
            isVideoMuted: boolean;
            isAudioMuted: boolean;
            uid: string;
            joinedAt: string;
        };
    };
}

declare interface ICallsettings {
    screenShareMode?: 'default' | 'presenter';
    ShowEndCallButton?: boolean;
    ShowRecordingButton?: boolean;
    idleTimeoutPeriod?: number;
    StartRecordingOnCallStart?: boolean;
    ShowMuteAudioButton?: boolean;
    ShowPauseVideoButton?: boolean;
    ShowScreenShareButton?: boolean;
    ShowSwitchToVideoCallButton?: boolean;
    defaultLayout?: boolean;
    isAudioCall?: boolean;
    isAudioOnly?: boolean;
    user?: {
        name: string;
        avatar?: string;
        uid: string;
        jwt?: string;
    };
    mode?: (typeof CallConstants.MODE)[keyof typeof CallConstants.MODE];
    StartAudioMuted?: boolean;
    StartVideoMuted?: boolean;
    ShowSwitchModeButton?: boolean;
    ShowVirtualBackgroundSetting?: boolean;
    VirtualBackground?: {
        AllowBackgroundBlur?: boolean;
        AllowUserImages?: boolean;
        ShowDefaultImages?: boolean;
        SetImages?: string[];
        EnforceBackgroundBlur?: 0 | 1 | 2;
        EnforceBackgroundImage?: string;
    };
    AvatarMode?: 'circle';
    MainVideoContainerSetting?: {
        videoFit?: 'contain' | 'cover';
        zoomButton?: {
            visible?: boolean;
            visibility?: boolean;
            position?: TPosition;
        };
        nameLabel?: {
            visible?: boolean;
            visibility?: boolean;
            position?: TPosition;
            color?: TColor;
        };
        network?: {
            visible?: boolean;
            visibility?: boolean;
            position?: TPosition;
        };
    };
    customCSS?: string;
    analyticsSettings?: {
        ANALYTICS_HOST?: string;
        ANALYTICS_VERSION?: string;
        ANALYTICS_PING_DISABLED?: boolean;
        ANALYTICS_USE_SSL?: boolean;
    };
}

/**
 * `initiateCall` error: `USER_NOT_LOGGED_IN` when no user is logged in,
 * `SESSION_ALREADY_ACTIVE` while a session is joined (the call is not
 * created), otherwise the validation / network / API failure of the request.
 */
export declare type InitiateCallException = CometChatAPIException | {
    name: 'USER_NOT_LOGGED_IN' | 'SESSION_ALREADY_ACTIVE';
    message: string;
    timestamp: number;
};

export declare interface InitiateCallOptions {
    /** Kind of call to place. Defaults to `'video'`. */
    type?: CallType;
    /** Whether `receiver` is a user UID or a group GUID. Defaults to `'user'`. */
    receiverType?: CallReceiverType;
    /**
     * Settings for the session that is prepared once the call is created.
     * Frozen at prepare — this is the only configuration point of the
     * returned `session` (see `CometChatCalls.connect`).
     *
     * `isPeerCall` is forced to `true` for a call to a user (`receiverType:
     * 'user'`), whatever is passed here; a group call uses it as passed.
     */
    sessionSettings?: SessionSettings;
}

/**
 * The call created by `CometChatCalls.initiateCall`, flattened from the
 * server's "call initiated" message envelope.
 */
export declare interface InitiatedCall {
    /** Session ID of the call — pass it to `generateToken()` to join. */
    sessionId: string;
    /** ID of the "call initiated" message delivered to the receiver. */
    messageId: string;
    conversationId: string;
    /** UID of the logged-in user who placed the call. */
    sender: string;
    receiver: string;
    receiverType: CallReceiverType;
    type: CallType;
    status: string;
    initiatedAt: number;
    /**
     * The session being prepared for this call so the join is near-instant
     * when the receiver accepts: join it with `session.join(container)`.
     * `initiateCall` hands it back while the prepare is still in flight
     * (`prepareStatus: 'pending'`); await `session.settled` or read
     * `session.prepareStatus` later for the outcome. A prepare failure
     * (`'failed'`, error on `session.error`, e.g. `TOKEN_GENERATION_FAILED`)
     * does **not** fail the `initiateCall` result, because by then the call
     * already exists on the server and the receiver is ringing. After a failed
     * prepare `session.join(container)` still works: it performs a normal
     * direct join. On a token generation failure `session.callToken` is
     * empty, so fall back to `generateToken(sessionId)` yourself.
     *
     * It is the SDK's one session object (see `CallSession`): a later
     * `connect()` for another session re-points it at that session.
     */
    session: CallSession;
}

/**
 * The static methods of a class as instance methods (`prototype` and
 * non-function statics dropped, `Excluded` names left out). Homomorphic on
 * purpose so the JSDoc of every static carries over to the instance method.
 */
declare type InstanceMethodsOf<T, Excluded extends PropertyKey = never> = {
    [K in keyof T as K extends 'prototype' | Excluded ? never : T[K] extends Fn ? K : never]: T[K];
};

declare const INTERNAL_EVENTS: {
    readonly connectionWillClose: "internal.sessionWillClose";
    readonly onConnectionEstablished: "internal.onConnectionEstablished";
    readonly onSessionJoined: "internal.onSessionJoined";
    readonly notification: "internal.notification";
    readonly queryPermission: "internal.queryPermission";
    readonly lifecycle: {
        readonly componentDidMount: "internal.componentDidMount";
        readonly componentWillUnmount: "internal.componentWillUnmount";
        readonly SDKInitialized: "internal.SDKInitialized";
    };
};

declare type InternalEvents = {
    [INTERNAL_EVENTS.onConnectionEstablished]: () => void;
    [INTERNAL_EVENTS.connectionWillClose]: () => void;
    [INTERNAL_EVENTS.notification]: (payload: {
        message: string;
        type: NotificationType;
        icon?: NotificationIcon;
        duration?: number;
        position?: 'top' | 'bottom';
        action?: {
            label: string;
            onPress: () => void;
        };
    }) => void;
    [INTERNAL_EVENTS.lifecycle.componentDidMount]: () => void;
    [INTERNAL_EVENTS.lifecycle.componentWillUnmount]: () => void;
    [INTERNAL_EVENTS.onSessionJoined]: () => void;
    [INTERNAL_EVENTS.lifecycle.SDKInitialized]: () => void;
    [INTERNAL_EVENTS.queryPermission]: () => void;
};

declare interface IOngoingCallListener {
    onUserJoined: (user: Partial<ICallEventsData['onUserJoined']>) => void;
    onUserLeft: (user: Partial<ICallEventsData['onUserJoined']>) => void;
    onUserListUpdated: (userList: Partial<ICallEventsData['onUserListUpdated']>) => void;
    onMediaDeviceListUpdated: (devices: Partial<ICallEventsData['onMediaDeviceListUpdated']>) => void;
    onRecordingStarted: (event: Partial<ICallEventsData['onRecordingStarted']>) => void;
    onRecordingStopped: () => void;
    onScreenShareStarted: () => void;
    onScreenShareStopped: () => void;
    onUserMuted: (event: Partial<ICallEventsData['onUserMuted']>) => void;
    onUserUnMuted: (event: Partial<ICallEventsData['onUserUnMuted']>) => void;
    onCallSwitchedToVideo: (event: Partial<ICallEventsData['onCallSwitchedToVideo']>) => void;
    onCallEnded: () => void;
    onSessionTimeout: () => void;
    onCallEndButtonPressed: () => void;
    onError: (error: CometChatCallsException) => void;
}

declare interface IUserWithExtraData {
    name: string;
    avatar: string;
    status: string;
    isVideoMuted: string;
    isAudioMuted: string;
    showVideo: string;
    isLocalUser: string;
    audioTrack: string;
    id: string;
    uid: string;
    joinedAt: string;
    videoTrack: string;
    stats: string;
}

/**
 * `joinSession` / `CallSession.join()` error:
 * - the token could not be verified (`VerifyTokenException`), or
 *   `session.join()` was called when nothing was ever prepared or joined
 *   (`VALIDATION_ERROR`);
 * - `SESSION_SETTINGS_REQUIRED` — `joinSession()` was called without settings;
 * - `SESSION_ALREADY_PREPARED` — `joinSession()` was called while a session is
 *   prepared: join it with `session.join(container)` or cancel it with
 *   `session.leave()` first;
 * - `SESSION_CANCELLED` — the join was cancelled by `leaveSession()` /
 *   `endSessionForAll()` before it completed, or `session.join()` was called
 *   on a session whose prepare was cancelled (`connect()` again to prepare
 *   it afresh).
 */
export declare type JoinSessionException = VerifyTokenException | {
    name: 'SESSION_SETTINGS_REQUIRED' | 'SESSION_ALREADY_PREPARED' | 'SESSION_CANCELLED';
    message: string;
};

declare const LAYOUT: {
    readonly TILE: "TILE";
    readonly SIDEBAR: "SIDEBAR";
    readonly SPOTLIGHT: "SPOTLIGHT";
};

declare type Layout = ValueOf<typeof LAYOUT>;

declare interface LoginListener {
    onLoginSuccess?: (user: User_2) => void;
    onLoginFailure?: (error: CometChatException) => void;
    onLogoutSuccess?: () => void;
    onLogoutFailure?: (error: CometChatException) => void;
}

declare class MainVideoContainerSetting {
    private nameLabel;
    /**
     *
     * @param {string} mainVideoAspectRatio
     * This method is used to set the aspect ratio of main video.
     * The default value is `contain`
     * @returns
     */
    setMainVideoAspectRatio(_mainVideoAspectRatio: (typeof CallSettings.ASPECT_RATIO)[keyof typeof CallSettings.ASPECT_RATIO]): void;
    /**
     *
     * @param {string} position
     * @param {boolean} visibility
     * This method is used to set the position & visibility parameter of the full screen button.
     * By default the full screen button is visible in the `bottom-right` position.
     * @returns
     */
    setFullScreenButtonParams(_position: (typeof CallSettings.POSITION)[keyof typeof CallSettings.POSITION], _visibility: boolean): void;
    /**
     *
     * @param {string} position
     * @param {boolean} visibility
     * @param {string} backgroundColor
     * This method is used to set the position, visibility & background color of the name label.
     * By default the name label is visible in the `bottom-left` position with a background-color `rgba(27, 27, 27, 0.4)`
     * Only `visibility` is still honoured (as the `hideParticipantLabel` session
     * setting); the position and background color have no effect.
     * @returns
     */
    setNameLabelParams(_position: (typeof CallSettings.POSITION)[keyof typeof CallSettings.POSITION], visibility: boolean, _backgroundColor: string): void;
    /**
     *
     * @param {string} position
     * @param {boolean} visibility
     * This method is used to set the position, visibility of the network label.
     * By default the network label is visible in the `bottom-right` position.
     * @returns
     */
    setNetworkLabelParams(_position: (typeof CallSettings.POSITION)[keyof typeof CallSettings.POSITION], _visibility: boolean): void;
}

declare type MobileSDKEvents = SDKEvents & {
    onAudioModeChanged: (payload: AudioMode['type']) => void;
    /**
     * Fired when the list of available audio modes changes,
     * e.g. a Bluetooth device or headphones are connected/disconnected.
     *
     * @param payload - The updated list of available audio modes.
     */
    onAudioModesChanged: (payload: AudioMode[]) => void;
    onCameraFacingChanged: (payload: CameraFacing) => void;
    onSwitchCameraButtonClicked: () => void;
    onPictureInPictureLayoutEnabled: () => void;
    onPictureInPictureLayoutDisabled: () => void;
};

/** The leading icon of a notification. None when unset. */
declare type NotificationIcon = 'check' | 'info' | 'video-off';

declare type NotificationType = 'info' | 'success' | 'warning' | 'error';

declare class OngoingCallListener {
    /* Excluded from this release type: onYouLeft */
    /* Excluded from this release type: onYouJoined */
    /**
     * This event is triggered when a user joins the call.
     */
    onUserJoined?: IOngoingCallListener['onUserJoined'];
    /**
     * This event is triggered when a user leaves the call.
     */
    onUserLeft?: IOngoingCallListener['onUserLeft'];
    /**
     * This event is triggered when the participant list of the call changes.
     */
    onUserListUpdated?: IOngoingCallListener['onUserListUpdated'];
    /**
     * This event is triggered when the media device list changes.
     */
    onMediaDeviceListUpdated?: IOngoingCallListener['onMediaDeviceListUpdated'];
    /**
     * This event is triggered when someone starts recording the call.
     */
    onRecordingStarted?: IOngoingCallListener['onRecordingStarted'];
    /**
     * This event is triggered when someone stops recording the call.
     */
    onRecordingStopped?: IOngoingCallListener['onRecordingStopped'];
    /**
     * This event is triggered when someone starts sharing their screen in the call.
     */
    onScreenShareStarted?: IOngoingCallListener['onScreenShareStarted'];
    /**
     * This event is triggered when someone stops sharing their screen in the call.
     */
    onScreenShareStopped?: IOngoingCallListener['onScreenShareStopped'];
    /**
     * This event is triggered when a user is muted.
     */
    onUserMuted?: IOngoingCallListener['onUserMuted'];
    /**
     * This event is triggered when a user is unmuted.
     */
    onUserUnMuted?: IOngoingCallListener['onUserUnMuted'];
    /**
     * This event is triggered when an audio call is switched to a video call.
     */
    onCallSwitchedToVideo?: IOngoingCallListener['onCallSwitchedToVideo'];
    /**
     * This event is triggered when the call is ended.
     */
    onCallEnded?: IOngoingCallListener['onCallEnded'];
    /**
     * This event is triggered when the call is ended due to session timeout.
     */
    onSessionTimeout?: IOngoingCallListener['onSessionTimeout'];
    /**
     * This event is triggered when an error occurs.
     */
    onError?: IOngoingCallListener['onError'];
    /**
     * This event is triggered when user presses end call button.
     */
    onCallEndButtonPressed?: IOngoingCallListener['onCallEndButtonPressed'];
    constructor(eventObj: Partial<IOngoingCallListener>);
}

declare type Participant = HumanParticipant | VirtualParticipant;

/**
 * Represents a participant in a call.
 */
declare class Participant_2 {
    /**
     * The unique identifier of the participant.
     */
    private uid;
    /**
     * The name of the participant.
     */
    private name;
    /**
     * The avatar of the participant.
     */
    private avatar;
    /**
     * The total audio minutes of the participant.
     */
    private totalAudioMinutes;
    /**
     * The total video minutes of the participant.
     */
    private totalVideoMinutes;
    /**
     * The total duration in minutes of the participant.
     */
    private totalDurationInMinutes;
    /**
     * The device ID of the participant.
     */
    private deviceID;
    /**
     * Whether the participant has joined the call or not.
     */
    private hasJoined;
    /**
     * The timestamp when the participant joined the call.
     */
    private joinedAt;
    /**
     * The timestamp when the participant left the call.
     */
    private leftAt;
    /**
     * The media ID of the participant.
     */
    private mid;
    /**
     * The state of the participant.
     */
    private state;
    /**
     * Creates a new instance of Participant.
     * @param object - The object containing the participant data.
     */
    constructor(object: any);
    /**
     * Gets the unique identifier of the participant.
     * @returns The unique identifier of the participant.
     */
    getUid(): string;
    /**
     * Sets the unique identifier of the participant.
     * @param value - The unique identifier of the participant.
     */
    setUid(value: string): void;
    /**
     * Gets the name of the participant.
     * @returns The name of the participant.
     */
    getName(): string;
    /**
     * Sets the name of the participant.
     * @param value - The name of the participant.
     */
    setName(value: string): void;
    /**
     * Gets the avatar of the participant.
     * @returns The avatar of the participant.
     */
    getAvatar(): string;
    /**
     * Sets the avatar of the participant.
     * @param value - The avatar of the participant.
     */
    setAvatar(value: string): void;
    /**
     * Gets the total audio minutes of the participant.
     * @returns The total audio minutes of the participant.
     */
    getTotalAudioMinutes(): number;
    /**
     * Sets the total audio minutes of the participant.
     * @param value - The total audio minutes of the participant.
     */
    setTotalAudioMinutes(value: number): void;
    /**
     * Gets the total video minutes of the participant.
     * @returns The total video minutes of the participant.
     */
    getTotalVideoMinutes(): number;
    /**
     * Sets the total video minutes of the participant.
     * @param value - The total video minutes of the participant.
     */
    setTotalVideoMinutes(value: number): void;
    /**
     * Gets the total duration in minutes of the participant.
     * @returns The total duration in minutes of the participant.
     */
    getTotalDurationInMinutes(): number;
    /**
     * Sets the total duration in minutes of the participant.
     * @param value - The total duration in minutes of the participant.
     */
    setTotalDurationInMinutes(value: number): void;
    /**
     * Gets the device ID of the participant.
     * @returns The device ID of the participant.
     */
    getDeviceID(): string;
    /**
     * Sets the device ID of the participant.
     * @param value - The device ID of the participant.
     */
    setDeviceID(value: string): void;
    /**
     * Gets whether the participant has joined the call or not.
     * @returns Whether the participant has joined the call or not.
     */
    getHasJoined(): boolean;
    /**
     * Sets whether the participant has joined the call or not.
     * @param value - Whether the participant has joined the call or not.
     */
    setHasJoined(value: boolean): void;
    /**
     * Gets the timestamp when the participant joined the call.
     * @returns The timestamp when the participant joined the call.
     */
    getJoinedAt(): number;
    /**
     * Sets the timestamp when the participant joined the call.
     * @param value - The timestamp when the participant joined the call.
     */
    setJoinedAt(value: number): void;
    /**
     * Gets the timestamp when the participant left the call.
     * @returns The timestamp when the participant left the call.
     */
    getLeftAt(): number;
    /**
     * Sets the timestamp when the participant left the call.
     * @param value - The timestamp when the participant left the call.
     */
    setLeftAt(value: number): void;
    /**
     * Gets the media ID of the participant.
     * @returns The media ID of the participant.
     */
    getMid(): string;
    /**
     * Sets the media ID of the participant.
     * @param value - The media ID of the participant.
     */
    setMid(value: string): void;
    /**
     * Gets the state of the participant.
     * @returns The state of the participant.
     */
    getState(): string;
    /**
     * Sets the state of the participant.
     * @param value - The state of the participant.
     */
    setState(value: string): void;
    /**
     * Creates a new instance of Participant from a JSON object.
     * @param object - The JSON object containing the participant data.
     * @returns A new instance of Participant.
     */
    static getParticipantFromJson(object: any): Participant_2;
}

/** File-local alias of {@link CallParticipant}; the two cannot drift. */
declare type Participant_3 = CallParticipant;

declare const ParticipantSchema: v.ObjectSchema<{
    readonly pid: v.StringSchema<undefined>;
    readonly name: v.StringSchema<undefined>;
    readonly uid: v.OptionalSchema<v.StringSchema<undefined>, undefined>;
    readonly avatar: v.OptionalSchema<v.StringSchema<undefined>, undefined>;
}, undefined>;

declare type PrepareSessionErrorName = 'SESSION_ALREADY_ACTIVE' | 'SESSION_ID_REQUIRED' | 'CONNECTION_FAILED' | 'CONFERENCE_FAILED' | 'PREPARE_TIMEOUT' | 'PREPARE_ABORTED'
/** An unexpected throw inside the prepare; `details` carries the cause. */
| 'PREPARE_FAILED' | (string & {});

export declare interface PrepareSessionException {
    name: PrepareSessionErrorName;
    message: string;
    details?: unknown;
}

/**
 * Outcome of a core `prepareSession()` call. `cancelled` is not an error:
 * the app called `leaveSession()` (or started a different prepare) while the
 * prepare was in flight.
 */
declare type PrepareSessionOutcome = {
    status: PrepareSessionStatus;
    error: null;
} | {
    status: 'failed';
    error: PrepareSessionException;
};

export declare type PrepareSessionStatus = 'prepared' | 'cancelled';

/**
 * Session object (design-docs/SESSION_OBJECT_DESIGN.md, amended 2026-09-06).
 *
 * `SessionCore` is the platform-agnostic base of the session object
 * `CometChatCalls.connect()` / `initiateCall()` / `getActiveSession()` hand
 * out. Like the Android and iOS `CallSession` it is a **singleton** per
 * platform: it always describes the session the SDK currently owns — the one
 * being prepared or prepared, or the one joined, through a prepare or
 * directly — so a handle kept from an earlier session reports the newer one
 * rather than going stale. It is a thin handle over the core session phase
 * machine (`handlers/session.ts`, which needs no knowledge of it): it carries
 * the identity of the session (session ID, call token, frozen settings) and
 * the outcome of its prepare, and mirrors every static of
 * {@link SessionMethodsCore} as an instance method that acts while a session
 * is live and warns otherwise.
 *
 * The platform layers (`calls-sdk-javascript`, React Native) subclass it, add
 * their own extras, and drive their one instance through the internal
 * hooks: {@link SessionCore.beginPrepare} when a prepare starts,
 * {@link SessionCore.settle} once it has settled and
 * {@link SessionCore.beginDirectJoin} when a direct join takes the session
 * over. Every prepare gets an id, and a reply that arrives for a prepare
 * that was superseded meanwhile is ignored, so it can never report over the
 * session that took its place.
 */
/**
 * Outcome of the prepare this object currently describes. `none` before the
 * first `connect()` and for a session that was joined directly (nothing was
 * prepared); `pending` while the prepare is in flight; then `prepared` (the
 * actual join will be near-instant), `cancelled` (`leave()` /
 * `leaveSession()` was called meanwhile, or a later `connect()` superseded
 * it) or `failed` (`error` is set — and `connect()` rejected with it). A dead
 * prepare never blocks the app: the actual join falls back to a direct join
 * with the frozen settings.
 */
export declare type PrepareStatus = 'none' | 'pending' | PrepareSessionOutcome['status'];

/**
 * Represents a recording object.
 */
declare class Recording {
    /**
     * The recording ID.
     */
    private rid;
    /**
     * The URL of the recording.
     */
    private recording_url;
    /**
     * The start time of the recording.
     */
    private startTime;
    /**
     * The end time of the recording.
     */
    private endTime;
    /**
     * The duration of the recording.
     */
    private duration;
    /**
     * Creates a new instance of the Recording class.
     * @param data - The data to initialize the recording object.
     */
    constructor(data: any);
    /**
     * Gets the recording ID.
     * @returns The recording ID.
     */
    getRid(): string;
    /**
     * Sets the recording ID.
     * @param value - The recording ID to set.
     */
    setRid(value: string): void;
    /**
     * Gets the recording URL.
     * @returns The recording URL.
     */
    getRecordingURL(): string;
    /**
     * Sets the recording URL.
     * @param value - The recording URL to set.
     */
    setRecordingURL(value: string): void;
    /**
     * Gets the start time of the recording.
     * @returns The start time of the recording.
     */
    getStartTime(): number;
    /**
     * Sets the start time of the recording.
     * @param value - The start time of the recording to set.
     */
    setStartTime(value: number): void;
    /**
     * Gets the end time of the recording.
     * @returns The end time of the recording.
     */
    getEndTime(): number;
    /**
     * Sets the end time of the recording.
     * @param value - The end time of the recording to set.
     */
    setEndTime(value: number): void;
    /**
     * Gets the duration of the recording.
     * @returns The duration of the recording.
     */
    getDuration(): number;
    /**
     * Sets the duration of the recording.
     * @param value - The duration of the recording to set.
     */
    setDuration(value: number): void;
    /**
     * Creates a new Recording object from the given JSON data.
     * @param data - The JSON data to create the Recording object from.
     * @returns A new Recording object.
     */
    static getRecordingFromJson(data: any): Recording;
}

declare type Region = _TRegion | Omit<string, _TRegion>;

export declare type Result<T, E = Error> = {
    data: T;
    error: null;
} | {
    data: null;
    error: E;
};

declare type SDKEvents = Omit<_SDKEvents, 'onParticipantListChanged' | 'onConnectionFailed'> & {
    onCallLayoutChanged: (payload: Layout) => void;
    onConnectionFailed: (payload: ConnectionError) => void;
    onParticipantListVisible: () => void;
    onParticipantListHidden: () => void;
    onParticipantListChanged: (payload: Participant_3[]) => void;
};

declare type _SDKEvents = {
    [k in ValueOf<typeof EVENT_LISTENER_METHODS.SessionStatusListener>]: () => void;
} & {
    [k in ValueOf<typeof EVENT_LISTENER_METHODS.MediaEventsListener>]: () => void;
} & {
    [k in ValueOf<typeof EVENT_LISTENER_METHODS.ParticipantEventsListner>]: (payload: Participant_3) => void;
} & {
    [k in ValueOf<typeof EVENT_LISTENER_METHODS.ButtonClickListener>]: () => void;
};

/**
 * Statics of {@link SessionMethodsCore} that are not mirrored onto
 * {@link SessionCore}: they get real instance implementations instead, except
 * `leaveSession` / `endSession`, which the session object replaces with
 * `leave()`.
 */
declare const SESSION_CORE_OWN_METHODS: readonly ["leaveSession", "endSession", "endSessionForAll", "getSessionState", "getCallDetails", "getParticipants"];

declare const SESSION_TYPE: {
    readonly VOICE: "VOICE";
    readonly VIDEO: "VIDEO";
};

declare interface SessionCore<TSettings extends object = object, TEvents extends SessionEventMap = AllEvents> extends InstanceMethodsOf<typeof SessionMethodsCore, (typeof SESSION_CORE_OWN_METHODS)[number]> {
}

declare class SessionCore<TSettings extends object = object, TEvents extends SessionEventMap = AllEvents> {
    private _sessionId;
    private _callToken;
    private _settings;
    /** Which prepare the state below belongs to; a later one supersedes it. */
    private prepareId;
    /** `true` from {@link beginPrepare} until the prepare has settled. */
    private preparing;
    private outcome;
    private _settled;
    private resolveSettled;
    /* Excluded from this release type: __constructor */
    /**
     * The session this object describes — the ID `connect()` was called with.
     * `null` when nothing named it to the SDK: before the first `connect()`,
     * or for a session joined directly with a call token only.
     */
    get sessionId(): string | null;
    /**
     * The call token of the session this object describes: minted by
     * `connect()` (`''` until it exists — the object describes the session from
     * before the token does, so a cancel during the token generation lands on
     * it too) or handed to a direct join. This is what the actual join needs.
     */
    get callToken(): string;
    /** The session settings, frozen at prepare (D6) or applied by the direct join. */
    get settings(): Readonly<TSettings>;
    /**
     * Resolves once the current prepare has settled, with the same outcome as
     * {@link prepareStatus} / {@link error}; resolves `null` when there is no
     * prepare (before the first `connect()`, or after a direct join). A prepare
     * superseded by a later `connect()` settles `cancelled`.
     */
    get settled(): Promise<PrepareSessionOutcome | null>;
    /** Outcome of the current prepare; see {@link PrepareStatus}. */
    get prepareStatus(): PrepareStatus;
    /** Why the prepare failed; `null` unless `prepareStatus` is `failed`. */
    get error(): PrepareSessionException | null;
    /* Excluded from this release type: beginPrepare */
    /* Excluded from this release type: beginDirectJoin */
    /* Excluded from this release type: isPreparing */
    /* Excluded from this release type: setCallToken */
    /* Excluded from this release type: settle */
    /* Excluded from this release type: cancelPendingPrepare */
    /**
     * Whether the SDK owns a live session: one being prepared (from the
     * moment `connect()` is called, before any token exists), prepared, being
     * joined or joined — through a prepare or directly — or reconnecting.
     * `false` once the session ended, was cancelled or its prepare failed.
     * Same name and meaning as the Android / iOS `CallSession`, and what backs
     * `CometChatCalls.getActiveSession()`.
     */
    isSessionActive(): boolean;
    /** A session is live in the core: commands and the roster apply to it. */
    private isLive;
    /**
     * The current state of the session: the core session state, `idle` when
     * no session is live.
     */
    getSessionState(): SessionState;
    /**
     * Whether the local user is actually in the call: `true` only once the
     * session is joined. `false` while it is idle, preparing, prepared (in the
     * lobby), being joined or left — that is what {@link isSessionActive}
     * covers. Same name and meaning as the Android / iOS `CallSession`.
     */
    isSessionJoined(): boolean;
    /**
     * The remote participants of the active call session — the same roster the
     * `onParticipantListChanged` listener receives. Same as the static
     * `CometChatCalls.getParticipants()`.
     *
     * Returns an empty array when no session is active, and does so silently:
     * this is a getter, not a command, and the obvious cleanup pattern (handle
     * `onSessionLeft` → read the roster one last time) must not warn
     * (design-docs/GET_PARTICIPANTS_DESIGN.md D4). The guard is load-bearing
     * all the same — the stores are reset just after the session is left, so
     * there is a window in which the phase is already `left` while the roster
     * is still populated, and a stale roster must not leak through it.
     *
     * The array is a snapshot and does not update as the call changes.
     */
    getParticipants(): CallParticipant[];
    /**
     * Leaves the live session: cancels the prepare while merely preparing /
     * prepared (`onConnectionClosed` fires, `onSessionLeft` does not), leaves
     * the call once joined. A no-op when no session is live. Same as the
     * static `leaveSession()`.
     */
    leave(): Promise<void>;
    /**
     * Ends the live session for all participants (see the static
     * `endSessionForAll()`). Before the conference is joined this cancels the
     * connect exactly like {@link leave}; once joined the end request is sent
     * and the teardown arrives with the server's confirmation. A no-op when
     * no session is live.
     */
    endSessionForAll(): Promise<void>;
    /**
     * @deprecated This method is deprecated and not supported.
     */
    getCallDetails(_sessionID: string, _authToken: string): never;
    /**
     * Subscribes to an SDK event. Like a listener registered on the Android /
     * iOS `CallSession`, it stays registered across sessions until the
     * returned unsubscribe function is called. Same as the static
     * `CometChatCalls.addEventListener()`.
     */
    addEventListener<K extends keyof TEvents>(eventType: K, listener: NonNullable<TEvents[K]>): () => void;
    /* Excluded from this release type: reset */
    /* Excluded from this release type: guardActive */
    /**
     * Whether `callToken` / `sessionId` name the session this object
     * describes: by session ID when both sides know it (every
     * `generateToken()` mints a different token for the same session), by
     * token otherwise. Nothing matches an object that describes no session.
     */
    private isSameSession;
}

/**
 * The events a session object can subscribe to: any subset of the SDK
 * events (the platform layers narrow it to `WebSDKEvents` /
 * `MobileSDKEvents`).
 */
declare type SessionEventMap = {
    [K in keyof AllEvents]?: AllEvents[K];
};

declare class SessionMethods extends SessionMethodsCore {
    static startScreenSharing(): void;
    static stopScreenSharing(): void;
    /**
     * Whether this browser can share audio with a screen share: `true` on
     * desktop Chromium browsers. When it is, the screen picker offers tab audio
     * (and system audio on Windows and ChromeOS), mixed into the user's
     * microphone audio. See the `enableScreenShareAudio` session setting.
     */
    static isScreenShareAudioSupported(): boolean;
    static showSettingsDialog(): void;
    static hideSettingsDialog(): void;
    static showVirtualBackgroundDialog(): void;
    static hideVirtualBackgroundDialog(): void;
    static getAudioInputDevices(): AudioInputDevice[];
    static getAudioOutputDevices(): AudioOutputDevice[];
    static getVideoInputDevices(): VideoInputDevice[];
    static setAudioInputDevice(deviceId: string): void;
    static setAudioOutputDevice(deviceId: string): void;
    static setVideoInputDevice(deviceId: string): void;
    static clearVirtualBackground(): void;
    static setVirtualBackgroundBlurLevel(blurLevel: number): void;
    static setVirtualBackgroundImage(imageUrl: string): void;
    /**
     * @deprecated use startScreenSharing() instead
     */
    static startScreenShare(): void;
    /**
     * @deprecated use stopScreenSharing() instead
     */
    static stopScreenShare(): void;
    /**
     * @deprecated use setLayout() instead
     */
    static setMode(mode: (typeof CallConstants.MODE)[keyof typeof CallConstants.MODE]): void;
    /**
     * @deprecated use showVirtualBackgroundDialog() instead
     */
    static openVirtualBackground(): void;
    /**
     * @deprecated use hideVirtualBackgroundDialog() instead
     */
    static closeVirtualBackground(): void;
    /**
     * @deprecated use setVirtualBackgroundBlurLevel() instead
     */
    static setBackgroundBlur(blurLevel: number): void;
    /**
     * @deprecated use setVirtualBackgroundImage() instead
     */
    static setBackgroundImage(imageUrl: string): void;
}

declare class SessionMethodsCore {
    /**
     * Mutes or unmutes the local user's audio during the call.
     *
     * The boolean parameter exists for backward compatibility with the v4 SDK,
     * where `muteAudio(false)` was the way to unmute. New code should prefer
     * {@link SessionMethodsCore.unmuteAudio} for clarity.
     *
     * @param muteAudio - `true` (default) mutes the local audio track, `false` unmutes it.
     */
    static muteAudio(muteAudio?: boolean): void;
    /**
     * Unmutes the local user's audio during the call.
     */
    static unmuteAudio(): void;
    /**
     * Toggles the local user's audio mute state.
     * If audio is muted, it will be unmuted, and vice versa.
     */
    static toggleAudio(): void;
    /**
     * Pauses or resumes the local user's video stream.
     *
     * The boolean parameter exists for backward compatibility with the v4 SDK,
     * where `pauseVideo(false)` was the way to resume. New code should prefer
     * {@link SessionMethodsCore.resumeVideo} for clarity.
     *
     * @param pauseVideo - `true` (default) pauses the local video track, `false` resumes it.
     */
    static pauseVideo(pauseVideo?: boolean): void;
    /**
     * Resumes the local user's video stream.
     */
    static resumeVideo(): void;
    /**
     * Toggles the local user's video stream.
     * If video is paused, it will be resumed, and vice versa.
     */
    static toggleVideo(): void;
    /**
     * Local user leaves the current session. While a session is merely
     * prepared (see `prepareSession`), this cancels the prepare instead:
     * `onSessionLeft` is not fired, `onConnectionClosed` is. Also cancels a
     * `connect()` / join that is still generating or verifying its token, or
     * still connecting — the remaining steps are skipped and
     * `onConnectionClosed` fires once (design-docs/CANCEL_CONNECT_DESIGN.md).
     */
    static leaveSession(): void;
    /**
     * Returns the current session state:
     * - `idle` — no session;
     * - `preparing` — `prepareSession()` is connecting / joining;
     * - `prepared` — connected and joined in prepared state (invisible to
     *   others, no media); `joinSession()` will be near-instant;
     * - `joining` — a direct `joinSession()` (no prior prepare) is connecting;
     * - `joined` — the local user is in the session.
     */
    static getSessionState(): SessionState;
    /**
     * Ends the current session for all participants.
     * This will terminate the conference and disconnect everyone. Also honoured
     * while the session is merely prepared (see `connect()`): the prepared user
     * is in the room at the signalling level, so the end request is sent as is.
     * The server only acts on it when the local user is a moderator. Before
     * the conference is joined (token generation / verification, connecting,
     * join in flight) there is nothing to end for anyone else: this cancels the
     * connect exactly like `leaveSession()` (CANCEL_CONNECT_DESIGN D4).
     */
    static endSessionForAll(): void;
    /**
     * Retrieves the current list of remote participants in the call session —
     * the same roster the `onParticipantListChanged` listener receives (both go
     * through one helper, so they can never disagree). The local user is not in
     * it, and neither are the recorder and transcriber bots. A participant's
     * `uid` is `undefined` until its `user-info` arrives, and stays so for a
     * remote on an older SDK, which never sends one
     * (design-docs/GET_PARTICIPANTS_DESIGN.md D1, D8).
     *
     * The array is a snapshot: it is safe to sort / mutate, and it does not
     * update as the call changes — re-call this, or subscribe to
     * `onParticipantListChanged`.
     *
     * @returns The remote participants of the call session; `[]` when the local
     * user is alone in it.
     */
    static getParticipants(): CallParticipant[];
    /**
     * Raises the user's virtual hand in the call.
     */
    static raiseHand(): void;
    /**
     * Lowers the user's virtual hand in the call.
     */
    static lowerHand(): void;
    /**
     * Toggles the user's virtual hand state.
     * If the hand is raised, it will be lowered, and vice versa.
     */
    static toggleHand(): void;
    /**
     * Switches between the front and rear camera.
     */
    static switchCamera(): void;
    /**
     * Asks the other person in a voice peer call to switch to video, as the
     * SDK's camera button does. Use it from the host app's own button.
     *
     * By default it opens the SDK's confirm step with the camera preview, and
     * the person sends the request from there. With `skipConfirmation: true`
     * it sends the request at once and shows the waiting state. With
     * `switchToVideoVersion: 'v1'` there is no confirm step, so it always
     * sends at once.
     *
     * It acts only when all of these hold, checked in order:
     * 1. A session is live (session object only).
     * 2. The call is a voice peer call (`isPeerCall: true`, `sessionType:
     *    VOICE`, not headless) with `hideSwitchToVideoCallButton: false`.
     * 3. The conference is joined.
     * 4. There is one other participant, and their SDK supports the switch.
     * 5. No switch is open or done.
     *
     * Otherwise it does nothing. A build that keeps console output logs one
     * `console.warn` `requestSwitchToVideo() ignored: <reason>.`; the
     * published builds strip it. It works while `hideToggleVideoButton` or
     * `hideControlPanel` hides the SDK button.
     *
     * The switch opens the camera, so the browser or the OS asks for camera
     * permission. An iOS app needs `NSCameraUsageDescription` in its
     * Info.plist, even for a call that starts as voice.
     * @param options - `skipConfirmation` sends at once. Defaults to `false`.
     *   V1 ignores it.
     */
    static requestSwitchToVideo(options?: SwitchToVideoRequestOptions): void;
    /**
     * Sets the layout type for the call.
     * @param layout - The type of layout to set (tile, sidebar or spotlight).
     */
    static setLayout(layout: Layout): void;
    /**
     * Starts streaming the call to the given RTMP destination.
     * @param streamUrl - The RTMP ingest URL (e.g., "rtmp://a.rtmp.youtube.com/live2").
     * @param streamKey - The stream key for the destination (e.g., "xxxx-xxxx-xxxx-xxxx-xxxx").
     */
    static startStreaming(streamUrl: string, streamKey: string): void;
    /**
     * Stops the ongoing call streaming.
     */
    static stopStreaming(): void;
    /**
     * Starts recording the call.
     */
    static startRecording(): void;
    /**
     * Stops the ongoing call recording.
     */
    static stopRecording(): void;
    /**
     * Toggles the call recording state.
     * If recording is active, it will be stopped, and vice versa.
     */
    static toggleRecording(): void;
    /**
     * Starts transcription of the call.
     */
    static startTranscription(): void;
    /**
     * Stops the ongoing call transcription.
     */
    static stopTranscription(): void;
    /**
     * Pins a participant's video to focus on them.
     * @param participantId - The ID of the participant to pin.
     * @param type - The type of the participant.
     */
    static pinParticipant(participantId: string, type: Participant['type']): void;
    /**
     * Unpins a participant's video.
     */
    static unpinParticipant(): void;
    /**
     * Mutes the audio of a specific participant.
     * @param participantId - The ID of the participant to mute.
     */
    static muteParticipant(participantId: string): void;
    /**
     * Pauses the video stream of a specific participant.
     * @param participantId - The ID of the participant whose video to pause.
     */
    static pauseParticipantVideo(participantId: string): void;
    /**
     * Sets the unread message count displayed on the chat button.
     * @param count - The number of unread messages.
     */
    static setChatButtonUnreadCount(count: number): void;
    /**
     * Toggles the visibility of the participant list panel.
     */
    static toggleParticipantList(): void;
    /**
     * Shows the participant list panel.
     */
    static showParticipantList(): void;
    /**
     * Hides the participant list panel.
     */
    static hideParticipantList(): void;
    /**
     * @deprecated use requestSwitchToVideo() instead
     */
    static switchToVideoCall(): void;
    /**
     * @deprecated use leaveSession() instead
     */
    static endSession(): void;
    /**
     * Retrieves call details for a given session ID and auth token.
     * @param sessionID - The session ID of the call.
     * @param authToken - The authentication token required to make the API call.
     * @returns A Promise that resolves to a CallLog object containing the call details.
     * @throws {CometChatCallsException} If there is an error retrieving the call details.
     * @deprecated This method is deprecated and not supported.
     */
    static getCallDetails(_sessionID: string, _authToken: string): void;
}

/**
 * Lifecycle phase of the local session (see `store/conference.ts`).
 *
 * - `idle`      — no session.
 * - `preparing` — `prepareSession()` is connecting / joining the conference
 *                 (signalling only, no media).
 * - `prepared`  — conference joined in prepared state: invisible to others,
 *                 no tracks, no `onSessionJoined` yet.
 * - `joining`   — a direct `joinSession()` (no prior prepare) is connecting.
 * - `joined`    — the local user is joined (flag flipped, `onSessionJoined`
 *                 fired, media created).
 * - `left`      — transient state while a session is being torn down.
 */
declare type SessionPhase = 'idle' | 'preparing' | 'prepared' | 'joining' | 'joined' | 'left';

export declare type SessionSettings = Partial<ConfigStateWeb & ConfigStateBoth>;

/**
 * Public session state as reported by `getSessionState()`. The transient
 * `left` phase is reported as `idle`.
 */
declare type SessionState = Exclude<SessionPhase, 'left'>;

declare type SessionType = ValueOf<typeof SESSION_TYPE>;

declare const SPOTLIGHT_TILE_POSITION: {
    readonly TOP_LEFT: "TOP_LEFT";
    readonly TOP_RIGHT: "TOP_RIGHT";
    readonly BOTTOM_LEFT: "BOTTOM_LEFT";
    readonly BOTTOM_RIGHT: "BOTTOM_RIGHT";
};

declare type SpotlightTilePosition = ValueOf<typeof SPOTLIGHT_TILE_POSITION>;

/** Same values as the Chat SDK's `CometChat.StorageMode`. */
declare type StorageMode = 'local' | 'session';

declare const SWITCH_TO_VIDEO_VERSION: {
    readonly V1: "v1";
    readonly V2: "v2";
};

export declare type SwitchToVideoRequestOptions = {
    /**
     * Sends the request at once, without the SDK's confirm step. V1
     * (`switchToVideoVersion: 'v1'`) has no confirm step, so it always sends
     * at once.
     * @default false
     */
    skipConfirmation?: boolean;
};

declare type SwitchToVideoVersion = ValueOf<typeof SWITCH_TO_VIDEO_VERSION>;

declare type TColor = _TColor | Omit<string, _TColor>;

declare type _TColor = TRGB | TRGBA | THEX;

declare type _TDomain = `${string}.call-${_TRegion}.cometchat.io/v3.0/`;

declare type THEX = `#${string}`;

declare type TPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

/**
 * A single meeting-transcript artifact returned by the paginated
 * `GET /calls/:sessionId/transcriptions` endpoint.
 *
 * A record is a *pointer* to a downloadable transcript file, not the transcript
 * text/utterances themselves — fetch {@link Transcript.transcriptUrl} separately
 * to retrieve the content.
 *
 * Every field is optional: the server strips keys whose value is empty, so a
 * sparse record (e.g. `mid` absent until the pipeline sends `uniqueMeetingId`)
 * is normal and must parse without error.
 */
export declare interface Transcript {
    /** Transcript id. */
    tid?: string;
    /** Meeting id; absent until the pipeline sends `uniqueMeetingId`. */
    mid?: string;
    /** Room name. */
    roomName?: string;
    /** Meeting start time, epoch SECONDS. */
    startTime?: number;
    /** Meeting end time, epoch SECONDS. */
    endTime?: number;
    /** Meeting url. */
    url?: string;
    /** Transcript date. */
    transcriptDate?: string;
    /** Downloadable transcript JSON url. */
    transcriptUrl?: string;
    /** Arbitrary metadata bag. */
    metaData?: Record<string, unknown>;
}

/**
 * Represents a transcript artifact attached to a call log.
 *
 * Only present when the list request opted in via
 * `CallLogRequestBuilder.setHasTranscriptions(true)` — the server omits the
 * `transcriptions` array otherwise.
 *
 * A record is a *pointer* to a downloadable transcript file, not the transcript
 * text itself: fetch {@link Transcription.getTranscriptURL} separately to
 * retrieve the content.
 */
export declare class Transcription {
    /**
     * The transcript ID.
     */
    private tid;
    /**
     * The meeting ID; absent until the pipeline sends `uniqueMeetingId`.
     */
    private mid;
    /**
     * The room name of the meeting the transcript belongs to.
     */
    private roomName;
    /**
     * The start time of the transcribed meeting, in epoch seconds.
     */
    private startTime;
    /**
     * The end time of the transcribed meeting, in epoch seconds.
     */
    private endTime;
    /**
     * The transcript date.
     */
    private transcriptDate;
    /**
     * The URL of the downloadable transcript JSON.
     */
    private transcriptUrl;
    /**
     * Creates a new instance of the Transcription class.
     * @param data - The data to initialize the transcription object.
     */
    constructor(data: any);
    /**
     * Gets the transcript ID.
     * @returns The transcript ID.
     */
    getTid(): string;
    /**
     * Sets the transcript ID.
     * @param value - The transcript ID to set.
     */
    setTid(value: string): void;
    /**
     * Gets the meeting ID.
     * @returns The meeting ID.
     */
    getMid(): string;
    /**
     * Sets the meeting ID.
     * @param value - The meeting ID to set.
     */
    setMid(value: string): void;
    /**
     * Gets the room name.
     * @returns The room name.
     */
    getRoomName(): string;
    /**
     * Sets the room name.
     * @param value - The room name to set.
     */
    setRoomName(value: string): void;
    /**
     * Gets the start time of the transcribed meeting.
     * @returns The start time, in epoch seconds.
     */
    getStartTime(): number;
    /**
     * Sets the start time of the transcribed meeting.
     * @param value - The start time, in epoch seconds.
     */
    setStartTime(value: number): void;
    /**
     * Gets the end time of the transcribed meeting.
     * @returns The end time, in epoch seconds.
     */
    getEndTime(): number;
    /**
     * Sets the end time of the transcribed meeting.
     * @param value - The end time, in epoch seconds.
     */
    setEndTime(value: number): void;
    /**
     * Gets the transcript date.
     * @returns The transcript date.
     */
    getTranscriptDate(): string;
    /**
     * Sets the transcript date.
     * @param value - The transcript date to set.
     */
    setTranscriptDate(value: string): void;
    /**
     * Gets the URL of the downloadable transcript JSON.
     * @returns The transcript URL.
     */
    getTranscriptURL(): string;
    /**
     * Sets the URL of the downloadable transcript JSON.
     * @param value - The transcript URL to set.
     */
    setTranscriptURL(value: string): void;
    /**
     * Creates a new Transcription object from the given JSON data.
     *
     * Every key is passed through untouched, so newly-added server fields survive
     * without an SDK release.
     * @param data - The JSON data to create the Transcription object from.
     * @returns A new Transcription object.
     */
    static getTranscriptionFromJson(data: any): Transcription;
}

/**
 * A single, stateful request for one meeting's transcript artifacts. Holds the
 * pagination cursor and drives the paginated endpoint via `fetchNext()` /
 * `fetchPrevious()`. Create one with {@link TranscriptRequestBuilder}.
 */
declare class TranscriptRequest {
    private readonly limit;
    private readonly sessionId;
    private readonly config;
    /** Total pages reported by the server; `null` until a response reports one. */
    private totalPages;
    /** Page cursor; `0` before the first fetch. */
    private currentPage;
    /** Guards against overlapping in-flight fetches. */
    private inProgress;
    constructor(builder: TranscriptRequestBuilder, config: TranscriptRuntimeConfig);
    /**
     * Fetches the next page of transcripts.
     * @returns The page's transcripts, or `[]` when there are no more pages.
     * @throws {CometChatCallsException} on auth, concurrency, network or response errors.
     */
    fetchNext(): Promise<Transcript[]>;
    /**
     * Fetches the previous page of transcripts.
     * @returns The page's transcripts, or `[]` when already at the first page.
     * @throws {CometChatCallsException} on auth, concurrency, network or response errors.
     */
    fetchPrevious(): Promise<Transcript[] | []>;
    private makeAPICall;
}

/**
 * Builder for a {@link TranscriptRequest}.
 *
 * @example
 * const request = new CometChatCalls.TranscriptRequestBuilder()
 *   .setSessionId('v1.us.2547167fe69871fd.pranav')
 *   .setLimit(10)
 *   .build();
 * const page = await request.fetchNext();
 */
declare class TranscriptRequestBuilder {
    /* Excluded from this release type: limit */
    /* Excluded from this release type: sessionId */
    /**
     * Sets the meeting/session id whose transcripts to fetch. Required.
     * @param sessionId - The session id (e.g. `v1.us.<appId>.<user>`).
     */
    setSessionId(sessionId: string): this;
    /**
     * Sets the page size. Optional; defaults to 30 and is clamped to `[1, 1000]`.
     * @param limit - Transcripts to fetch per page.
     */
    setLimit(limit: number): this;
    /**
     * Validates pre-flight state and builds the request.
     * @throws {CometChatCallsException} `NOT_INITIALIZED` if `init()` was not called,
     *   or `SESSION_ID_REQUIRED` if no session id was set.
     */
    build(): TranscriptRequest;
}

/**
 * Runtime context the transcript request needs but cannot reach on its own:
 * `getBaseURL('call')`, `appSettings` and `appId` are all private static on
 * `CometChatCalls`. The facade stashes this config at `finalizeInit()` (mirroring
 * how `APIHandler.setAppSettings({ host })` is already wired), and the request
 * reads it back here.
 *
 * The auth token is intentionally a live getter, not a captured value: the token
 * can change across a re-login, so it is read at fetch time from the public
 * `CometChatCalls.getUserAuthToken()`.
 */
declare interface TranscriptRuntimeConfig {
    /**
     * Calls base URL — `getBaseURL('call')`, honours the `appSettings.host`
     * override. `/calls/:sessionId/transcriptions` is a sub-route of the same
     * `/calls` resource the call-log list uses, so it lives on the calls host
     * (`<appId>.call-<region>.cometchat.io`), NOT the chat admin api host.
     */
    callsBaseURL: string;
    /** App id from the init'd settings. */
    appId: string;
    /** Live auth-token accessor (from the logged-in user); `null` when logged out. */
    getAuthToken: () => string | null;
}

declare type _TRegion = 'eu' | 'us' | 'in';

declare type TRGB = `rgb(${number}, ${number}, ${number})`;

declare type TRGBA = `rgba(${number}, ${number}, ${number}, ${number})`;

declare interface User extends AnyProperties {
    name: string;
    avatar?: string;
    uid: string;
}

declare interface User_2 {
    uid: string;
    name: string;
    status?: string;
    authToken?: string;
    lastActiveAt?: number;
    avatar?: string;
    role?: string;
    hasBlockedMe?: boolean;
    blockedByMe?: boolean;
    deactivatedAt?: number;
    wsChannel?: {
        identity: string;
    };
    jwt?: string;
}

declare type ValueOf<T> = T[keyof T];

declare interface VerifyTokenException extends Error {
    name: CometChatAPIException['name'];
    details?: unknown;
}

export declare type VideoInputDevice = MediaDeviceInfo & {
    kind: Extract<MediaDeviceKind, 'videoinput'>;
};

declare class VirtualBackground {
    private AllowBackgroundBlur;
    private AllowUserImages;
    private ShowDefaultImages;
    private SetImages;
    private EnforceBackgroundBlur;
    private EnforceBackgroundImage;
    constructor(builder?: VirtualBackgroundBuilder);
    shouldAllowBackgroundBlur(): boolean;
    shouldAllowUserImages(): boolean;
    shouldShowDefaultImages(): boolean;
    getImages(): Array<String>;
    isBackgroundBlurEnforced(): number;
    getEnforcedBackgroundImage(): string;
}

/* Excluded from this release type: VirtualBackgroundAdvancedConfig */

declare class VirtualBackgroundBuilder {
    /** @private */ AllowBackgroundBlur: boolean;
    /** @private */ AllowUserImages: boolean;
    /** @private */ ShowDefaultImages: boolean;
    /** @private */ SetImages: string[];
    /** @private */ EnforceBackgroundBlur: number;
    /** @private */ EnforceBackgroundImage: string;
    /**
     *
     * @param {boolean} AllowBackgroundBlur
     * This method will show the background blur option in Virtual Background.
     * If set to true it will show the background blur option.
     * Default value is true.
     * @returns
     */
    allowBackgroundBlur(AllowBackgroundBlur: boolean): this;
    /**
     *
     * @param {boolean} AllowUserImage
     * This method will allow the user to add custom images as background.
     * If set to true it will allow the user to add custom images as background.
     * Default value is true.
     * @returns
     */
    allowUserImages(AllowUserImages: boolean): this;
    /**
     *
     * @param {boolean} ShowDefaultImages
     * This method will show the default images to be used as background.
     * If set to true it will show the default images to be used as background.
     * Default value is true.
     * @returns
     */
    showDefaultImages(ShowDefaultImages: boolean): this;
    /**
     *
     * @param {boolean} SetImages
     * This method will allow user to add custom Images to be used as background. It takes in an array of URLs.
     * @returns
     */
    setImages(SetImages: string[]): this;
    /**
     *
     * @param {number} EnforceBackgroundBlur
     * This method will enforce background blur.
     * This method takes number as input which decides the blur level of the background.
     * Default value is 0.
     * @returns
     */
    enforceBackgroundBlur(EnforceBackgroundBlur: number): this;
    /**
     *
     * @param {string} EnforceBackgroundImage
     * This method will enforce background image.
     * If an URL of the image is sent then that image will be set as background.
     * By default no image is set.
     * @returns
     */
    enforceBackgroundImage(EnforceBackgroundImage: string): this;
    /**
     * This method will return an object of the VirtualBackground class.
     * @returns {VirtualBackground}
     */
    build(): VirtualBackground;
}

/**
 * Virtual background configuration for the web SDK.
 */
export declare type VirtualBackgroundConfig = {
    /**
     * Use the V2 engine: inference in a dedicated Web Worker (TF.js on
     * WebGPU / WebGL, or TFLite WASM), WebGL compositing and Insertable Streams.
     * When V2 fails to initialise (for example when the worker script cannot be
     * downloaded), the SDK automatically falls back to the V1 engine for the
     * rest of the page lifetime.
     *
     * @default false
     */
    enableV2?: boolean;
    /**
     * Base URL (with trailing slash) from which the virtual-background assets
     * are downloaded: the TFLite WASM binaries, the segmentation models and the
     * V2 inference worker script. Override this when self-hosting the assets.
     *
     * @default the CometChat CDN folder that serves the SDK assets
     */
    assetsBaseUrl?: string;
    /**
     * Images shown in the virtual background picker. When provided, these
     * replace the built-in CometChat images. Pass `[]` to show no images. A
     * plain string is shorthand for `{ src: string }`.
     * @default the built-in CometChat images
     */
    images?: ReadonlyArray<string | VirtualBackgroundImage>;
    /** Show the "Add Background" upload tile. @default true */
    allowUserImages?: boolean;
    /** Show the "Slightly Blur" and "Blur" options. @default true */
    allowBlur?: boolean;
    /* Excluded from this release type: advanced */
};

/** Payload of the `onVirtualBackgroundFailed` event. */
export declare type VirtualBackgroundFailure = {
    reason: VirtualBackgroundFailureReason;
};

/**
 * Why the virtual background stopped working:
 * - `initialization`: the engine could not be loaded or started.
 * - `inference`: segmentation kept failing while the background was applied.
 * - `image`: the background image could not be loaded.
 */
export declare type VirtualBackgroundFailureReason = 'initialization' | 'inference' | 'image';

/**
 * A single image shown in the virtual background picker.
 */
export declare type VirtualBackgroundImage = {
    /** Image URL. Must be CORS-enabled, or the effect fails to apply. */
    src: string;
    /** Tooltip / aria-label for the tile. @default "Background N" */
    label?: string;
};

declare interface VirtualParticipant extends Omit<HumanParticipant, 'role' | 'type'> {
    type: 'screen-share';
}

declare type WebSDKEvents = SDKEvents & {
    onAudioInputDeviceChanged: (device: MediaDeviceInfo) => void;
    onVideoInputDeviceChanged: (device: MediaDeviceInfo) => void;
    onAudioOutputDeviceChanged: (device: MediaDeviceInfo) => void;
    onAudioInputDevicesChanged: (device: MediaDeviceInfo[]) => void;
    onVideoInputDevicesChanged: (device: MediaDeviceInfo[]) => void;
    onAudioOutputDevicesChanged: (device: MediaDeviceInfo[]) => void;
    /**
     * Fired when the virtual background applied to the local camera fails. The
     * SDK pauses the local video instead of sending it without the background,
     * and resets the background to none.
     */
    onVirtualBackgroundFailed: (payload: VirtualBackgroundFailure) => void;
    /**
     * Fired when the local user starts sharing tab or system audio with their
     * screen share. The audio is mixed into their microphone audio.
     */
    onScreenShareAudioStarted: () => void;
    /** Fired when the local user stops sharing screen audio. */
    onScreenShareAudioStopped: () => void;
};

export { }


declare global {
    interface Window {
        CometChatCalls?: typeof CometChatCalls;
    }
}


declare global {
    interface Window {
        JitsiMeetJS: IJitsiMeetJS;
        APP: {
            conference: {
                _room?: any;
                getConnectionState: () => string | undefined;
                getStats: () => any;
            };
            connection?: any;
        };
    }
}

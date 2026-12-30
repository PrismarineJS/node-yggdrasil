/// <reference types="node" />

import { Agent as HttpAgent } from 'http'
import { Agent as HttpsAgent } from 'https'

declare namespace yggdrasil {
  export type AgentOption = HttpAgent | HttpsAgent | ((parsedUrl: URL) => HttpAgent | HttpsAgent)

  export interface ModuleOptions {
    host?: string
    agent?: AgentOption
  }

  export interface AuthOptions {
    user: string
    pass: string
    token?: string | null
    agent?: string
    version?: number
    requestUser?: boolean
  }

  export interface ProfileProperty {
    name: string
    value: string
    signature?: string
  }

  export interface Profile {
    id: string
    name: string
    properties?: ProfileProperty[]
  }

  export interface UserProperty {
    name: string
    value: string
  }

  export interface User {
    id: string
    username?: string
    email?: string
    properties?: UserProperty[]
  }

  export interface AuthResponse {
    accessToken: string
    clientToken: string
    selectedProfile?: Profile
    availableProfiles?: Profile[]
    user?: User
  }

  export interface HasJoinedResponse {
    id: string
    name: string
    properties?: ProfileProperty[]
  }

  export type Callback<T> = (err: Error | undefined, result: T) => void
  export type RefreshCallback = (err: Error | undefined, accessToken?: string, data?: AuthResponse) => void
  export type VoidCallback = (err?: Error) => void

  export interface Client {
    auth(options: AuthOptions): Promise<AuthResponse>
    auth(options: AuthOptions, cb: Callback<AuthResponse>): Promise<AuthResponse>

    refresh(accessToken: string, clientToken: string, requestUser?: boolean): Promise<[string, AuthResponse]>
    refresh(accessToken: string, clientToken: string, cb: RefreshCallback): Promise<AuthResponse>
    refresh(accessToken: string, clientToken: string, requestUser: boolean, cb: RefreshCallback): Promise<AuthResponse>

    validate(accessToken: string): Promise<string>
    validate(accessToken: string, cb: VoidCallback): Promise<string>

    signout(username: string, password: string): Promise<string>
    signout(username: string, password: string, cb: VoidCallback): Promise<string>

    invalidate(accessToken: string, clientToken: string): Promise<string>
    invalidate(accessToken: string, clientToken: string, cb: VoidCallback): Promise<string>
  }

  export interface Server {
    join(
      accessToken: string,
      selectedProfile: string,
      serverid: string,
      sharedsecret: Buffer | string,
      serverkey: Buffer | string
    ): Promise<string>
    join(
      accessToken: string,
      selectedProfile: string,
      serverid: string,
      sharedsecret: Buffer | string,
      serverkey: Buffer | string,
      cb: Callback<string>
    ): Promise<string>

    hasJoined(
      username: string,
      serverid: string,
      sharedsecret: Buffer | string,
      serverkey: Buffer | string
    ): Promise<HasJoinedResponse>
    hasJoined(
      username: string,
      serverid: string,
      sharedsecret: Buffer | string,
      serverkey: Buffer | string,
      cb: Callback<HasJoinedResponse>
    ): Promise<HasJoinedResponse>
  }

  export function server(moduleOptions?: ModuleOptions): Server
}

declare function yggdrasil(moduleOptions?: yggdrasil.ModuleOptions): yggdrasil.Client

export = yggdrasil

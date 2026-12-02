export type User = {
  readonly username: string;
  readonly password: string;
};

export const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
} satisfies Record<string, User>;

export type InvalidLogin = User & {
  readonly title: string;
  readonly error: string;
};

const noMatch = 'Epic sadface: Username and password do not match any user in this service';

export const invalidLogins: readonly InvalidLogin[] = [
  {
    title: 'locked out user is rejected',
    ...users.lockedOut,
    error: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    title: 'wrong password is rejected',
    username: users.standard.username,
    password: 'wrong_password',
    error: noMatch,
  },
  {
    title: 'unknown user is rejected',
    username: 'unknown_user',
    password: users.standard.password,
    error: noMatch,
  },
  {
    title: 'username is required',
    username: '',
    password: users.standard.password,
    error: 'Epic sadface: Username is required',
  },
  {
    title: 'password is required',
    username: users.standard.username,
    password: '',
    error: 'Epic sadface: Password is required',
  },
];

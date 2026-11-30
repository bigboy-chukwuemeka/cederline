import loginImage from '../assets/images/_ts-qdbf6d6246d-login-security.jpg'

function LoginVisual() {
  return (
    <aside className="public-login__visual">
      <img src={loginImage} alt="Laptop ready for secure online account access" />
      <div><span className="public-eyebrow">CEDARLINE ONLINE</span><p>A clear and secure way to access your banking experience.</p></div>
    </aside>
  )
}

export default function Login({
  mode,
  signInStep,
  setSignInStep,
  signInUsername,
  setSignInUsername,
  rememberUsername,
  setRememberUsername,
  showPassword,
  setShowPassword,
  mfaCode,
  setMfaCode,
  authMessage,
  authMessageType,
  authBusy,
  handleSubmit,
  handleForgotPassword,
  onCancel,
  onEnroll,
}) {
  if (mode === 'mfa-challenge') {
    return (
      <div className="account-app account-app--sign-in public-login">
        <LoginVisual />
        <div className="account-app__login-page">
          <section className="account-app__login-heading" aria-labelledby="form-title">
            <h1 id="form-title">Verify it’s you</h1>
            <p>Enter the current code from your authenticator app to continue.</p>
          </section>
          <section className="account-app__login-card" aria-label="Authenticator verification">
            <form className="account-app__login-form" onSubmit={handleSubmit}>
              {authMessage && <p className="account-app__auth-message" role="alert">{authMessage}</p>}
              <div className="account-app__field">
                <label htmlFor="mfaCode">6-digit authenticator code</label>
                <input autoComplete="one-time-code" autoFocus id="mfaCode" inputMode="numeric" maxLength={6} name="mfaCode" onChange={(event) => setMfaCode(event.target.value.replace(/\D/g, '').slice(0, 6))} pattern="[0-9]{6}" placeholder="000000" required value={mfaCode} />
              </div>
              <button className="account-app__login-continue" disabled={authBusy} type="submit">{authBusy ? 'Verifying…' : 'Verify and sign in'}</button>
              <button className="account-app__text-button" disabled={authBusy} onClick={onCancel} type="button">Cancel sign-in</button>
            </form>
          </section>
        </div>
      </div>
    )
  }

  if (mode === 'reset-password') {
    return (
      <div className="account-app account-app--sign-in public-login">
        <LoginVisual />
        <div className="account-app__login-page">
          <section className="account-app__login-heading" aria-labelledby="form-title">
            <h1 id="form-title">Choose a new password</h1>
            <p>Set a new password for your Cedarline account.</p>
          </section>
          <section className="account-app__login-card" aria-label="Reset your password">
            <form className="account-app__login-form" onSubmit={handleSubmit}>
              {authMessage && <p className="account-app__auth-message" role="alert">{authMessage}</p>}
              <div className="account-app__field">
                <label htmlFor="resetPassword">New password</label>
                <input autoComplete="new-password" id="resetPassword" minLength={12} name="password" placeholder="At least 12 characters" required type="password" />
                <span className="account-app__field-hint">Use at least 12 characters. A unique passphrase is recommended.</span>
              </div>
              <div className="account-app__field">
                <label htmlFor="resetPasswordConfirmation">Confirm new password</label>
                <input autoComplete="new-password" id="resetPasswordConfirmation" minLength={12} name="passwordConfirmation" placeholder="Re-enter your new password" required type="password" />
                <span className="account-app__field-hint">Enter the same password again.</span>
              </div>
              <button className="account-app__login-continue" disabled={authBusy} type="submit">{authBusy ? 'Updating password…' : 'Update password'}</button>
            </form>
          </section>
        </div>
      </div>
    )
  }

  return (
    <div className="account-app account-app--sign-in public-login">
      <LoginVisual />
      <div className="account-app__login-page">
        <section className="account-app__login-heading" aria-labelledby="form-title">
          <h1 id="form-title">{signInStep === 1 ? 'Sign in to your account' : 'Enter your password'}</h1>
          <p>{signInStep === 1 ? 'Log in with your Cedarline email address' : 'Enter your password to continue'}</p>
        </section>
        <section className="account-app__login-card" aria-label="Cedarline sign in">
          <form className="account-app__login-form" onSubmit={handleSubmit}>
            {authMessage && (
              <p className={`account-app__auth-message${authMessageType === 'success' ? ' account-app__auth-message--success' : authMessageType === 'info' ? ' account-app__auth-message--info' : ''}`} role={authMessageType === 'error' ? 'alert' : 'status'}>
                {authMessage}
              </p>
            )}
            {signInStep === 1 ? (
              <>
                <div className="account-app__field">
                  <label htmlFor="signInEmail">Email address</label>
                  <input autoComplete="email" defaultValue={signInUsername} id="signInEmail" name="email" onChange={(event) => setSignInUsername(event.target.value)} placeholder="you@example.com" required type="email" />
                </div>
                <label className="account-app__checkbox">
                  <input checked={rememberUsername} name="rememberUsername" onChange={(event) => setRememberUsername(event.target.checked)} type="checkbox" />
                  <span>Remember this email</span>
                </label>
              </>
            ) : (
              <>
                <div className="account-app__login-identity">
                  <div><span>Email address</span><strong>{signInUsername}</strong></div>
                  <button className="account-app__text-button" onClick={() => { setSignInStep(1); setShowPassword(false) }} type="button">Change</button>
                </div>
                <div className="account-app__field account-app__field--inline-action">
                  <label htmlFor="password">Password</label>
                  <input autoComplete="current-password" autoFocus id="password" name="password" placeholder="Enter your password" required type={showPassword ? 'text' : 'password'} />
                  <button aria-label={showPassword ? 'Hide password' : 'Show password'} className="account-app__field-action" onClick={() => setShowPassword(!showPassword)} type="button">{showPassword ? 'Hide' : 'Show'}</button>
                </div>
              </>
            )}
            <button className="account-app__login-continue" disabled={authBusy} type="submit">{authBusy ? 'Signing in…' : signInStep === 1 ? 'Continue' : 'Sign in'}</button>
          </form>
        </section>
        <div className="account-app__login-links">
          <p><button className="account-app__text-button" disabled={authBusy} onClick={handleForgotPassword} type="button">{authBusy ? 'Sending email…' : 'Forgot password?'}</button></p>
          <p>Don’t have a Cedarline account? <button className="account-app__text-button" onClick={onEnroll} type="button">Enroll now</button>.</p>
        </div>
      </div>
    </div>
  )
}

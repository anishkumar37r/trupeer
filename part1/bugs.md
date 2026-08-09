# Bug 1

Severity: Medium
Browser: Chrome 151.0
Operating System: Windows 10

## Description

The Reset Password flow accepts an invalid email address without displaying an appropriate validation error.

## Steps to Reproduce

1. Navigate to the login page: https://app.trupeer.ai/auth?tab=login
2. Click the "Forgot Password?" link.
3. On the "Forgot Password?" page, enter an invalid email address in the "Email" text field.
4. Click the "Continue" button.
5. If the message "For your security, please complete verification before trying again" is displayed, click "Continue" again.
6. Verify the result.

## Expected Behavior

The "Email" text field should validate the entered email address. If an invalid email address is entered, the system should display an appropriate validation error and prevent the user from proceeding.

## Actual Behavior

The "Email" text field accepts an invalid email address, and the user is allowed to proceed without receiving an appropriate email-format validation error.

## Evidence

Video Link: https://drive.google.com/file/d/1DvPQKfePkEuJvblrTTB9RkxpPUPVdqgg/view?usp=sharing




---------------------------------------------------------------------------------------------------------------------------------------------------




# Bug 2

Severity: Medium
Browser: Chrome 151.0
Operating System: Windows 10

## Description

The Reset Password email is not sent when the entered email address belongs to an account that was originally registered using Google Sign-In.

## Steps to Reproduce

1. Navigate to the login page: https://app.trupeer.ai/auth?tab=login
2. Click the "Forgotb Password?" link.
3. Enter an email address that is already registered using Google Sign-In in the "Email" text field.
4. Click the "Continue" button.
5. Check the inbox of the entered email address.

## Expected Behavior

The system should send a Reset Password email to the registered email address, even if the account was originally created using Google Sign-In.

## Actual Behavior

The Reset Password email is not sent to the email address associated with the Google Sign-In account.

## Evidence

Video Link: https://drive.google.com/file/d/19gMMLaluNnjB35UtUv9BFTQdhmomXn09/view?usp=sharing



---------------------------------------------------------------------------------------------------------------------------------------------------



# Bug 3

Severity: High
Browser: Chrome 151.0
Operating System: Windows 10

## Description

After the maximum number of reset-password attempts is reached for one email address, the timeout restriction is applied to other accounts logged in or accessed from the same system.

## Steps to Reproduce

1. Navigate to the login page: https://app.trupeer.ai/auth?tab=login
2. Click the "Forgot Password?" link.
3. Enter a valid email address in the "Email" text field and click the "Continue" button.
4. Click the "Retry" button multiple times until the maximum retry limit is reached and the timeout is triggered.
5. Enter a different valid email address in the "Email" text field and click the "Continue" button.
6. Verify the result.

## Expected Behavior

The timeout restriction should apply only to the email address that has reached the maximum number of retry attempts.

Other valid email addresses should be able to proceed with the password-reset process without being affected by the timeout.

## Actual Behavior

The timeout restriction is applied to other valid email addresses as well. The timeout message is displayed and the "Continue" button is disabled, even though those email addresses have not reached the maximum retry limit.

## Impact

A single account reaching the maximum retry limit prevents other users/accounts from proceeding with the password-reset process on the same system.

## Evidence

Video Link: https://drive.google.com/file/d/1ewnHCV8jCO8nBR9_tAH0SqVcx-b_fXls/view?usp=sharing



---------------------------------------------------------------------------------------------------------------------------------------------------



# Bug 4

Severity: High
Browser: Chrome 151.0
Operating System: Windows 10

## Description

The "New Password" and "Confirm Password" fields accept passwords that do not meet the required password policy.

## Steps to Reproduce

1. Navigate to the login page: https://app.trupeer.ai/auth?tab=login
2. Click the "Forgot Password?" link.
3. Enter a valid email address in the "Email" text field and click the "Continue" button.
4. Open the password-reset link received in the email inbox.
5. On the "Reset Password" page, enter `123` in both the "New Password" and "Confirm Password" fields.
6. Click the "Reset" button.
7. Verify the result.

## Expected Behavior

The "New Password" field should only accept passwords that meet the required password policy:

* At least 8 characters
* At least one uppercase letter
* At least one number

If an invalid password is entered, an appropriate validation error should be displayed and the password should not be reset.

## Actual Behavior

The system accepts the invalid password `123` and allows the user to proceed with the password-reset process.


## Evidence

Video Link: https://drive.google.com/file/d/1FbNd2Hj_Zkqc3WrNaJcw0OcxzvLVTZv4/view?usp=sharing



---------------------------------------------------------------------------------------------------------------------------------------------------




# Bug 5

Severity: High
Browser: Chrome 151.0
Operating System: Windows 10

## Description

A "Logo Upload Failed" error message is displayed when creating a Knowledge Base with a logo.

## Steps to Reproduce

1. Navigate to the login page: https://app.trupeer.ai/auth?tab=login
2. Log in to the application.
3. Click "Knowledge Base" from the side menu.
4. Click "Create New Knowledge Base".
5. In the "Create Knowledge Base" popup, enter valid data in all required fields.
6. Upload a valid logo.
7. Click the "Save and Exit" button.
8. Verify the result.

## Expected Behavior

The Knowledge Base should be created successfully with the uploaded logo.

## Actual Behavior

A "Logo Upload Failed" error message is displayed after clicking "Save and Exit", and the uploaded logo is not successfully added to the Knowledge Base.

## Impact

Users are unable to create a Knowledge Base with a logo, which affects the Knowledge Base creation workflow.

## Evidence

Video Link: https://drive.google.com/file/d/1GTgQI0qlB_FZr4nc8GHlQOh3b6_VsdTE/view?usp=sharing



---------------------------------------------------------------------------------------------------------------------------------------------------




# Bug 6

Severity: High
Browser: Chrome 151.0
Operating System: Windows 10

## Description

After rewriting the script using AI, the modified script is not immediately updated in the existing script section and does not match the audio of the modified video. The updated script is displayed correctly only after refreshing the page.

## Steps to Reproduce

1. Navigate to the login page: https://app.trupeer.ai/auth?tab=login
2. Log in to the application.
3. Click "Upload Video" and upload a video.
4. In the "Script" section, click the "Rewrite script again using AI" icon.
5. Enter a prompt in the "Add Custom Instruction" popup.
6. Click "Rewrite Script".
7. Wait for the AI-modified video to be generated.
8. Play the modified video and observe the audio and script.
9. Verify whether the displayed script matches the audio.
10. Refresh the page and verify the script again.

## Expected Behavior

The AI-modified script should be updated immediately in the existing "Script" section and should accurately match the audio of the modified video without requiring a page refresh.

## Actual Behavior

The AI-modified script is not updated in the existing "Script" section and does not match the audio of the modified video.

After refreshing the page, the updated script is displayed correctly.


## Evidence

Video Link: https://drive.google.com/file/d/1pVC-F75p2JR8nPQiApUZpBddiASKDPQc/view?usp=sharing



---------------------------------------------------------------------------------------------------------------------------------------------------



# Bug 7

Severity: Low
Browser: Chrome 151.0
Operating System: Windows 10

## Description

The "For Work" dropdown in the "How are you planning to use?" onboarding popup does not close when the user clicks outside the dropdown.

## Steps to Reproduce

1. Navigate to the login page: https://app.trupeer.ai/auth?tab=login
2. Sign up for the application.
3. During onboarding, locate the "How are you planning to use?" popup.
4. Click the "For Work" dropdown.
5. Click anywhere outside the dropdown.
6. Verify the result.

## Expected Behavior

The "For Work" dropdown should close automatically when the user clicks outside the dropdown area.

## Actual Behavior

The "For Work" dropdown remains open even after the user clicks outside the dropdown area.

## Evidence

Video Link: https://drive.google.com/file/d/1FD4kX0IdTFwUVtEN4TGqG1w367Fo5Lzp/view?usp=sharing

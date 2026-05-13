<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>KSG Feedback</title>
</head>
<body style="margin:0;padding:0;background-color:#f5f0e8;font-family:Arial,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f0e8;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

          {{-- Header --}}
          <tr>
            <td style="background-color:#7F622C;padding:36px 40px;">
              <p style="margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#CBD300;">
                Kenya School of Government
              </p>
              <h1 style="margin:10px 0 0;font-size:22px;color:#ffffff;font-weight:bold;">
                New Feedback Received
              </h1>
              <p style="margin:8px 0 0;font-size:13px;color:rgba(255,255,255,0.65);">
                Reference: <strong style="color:#CBD300;">{{ $feedback->reference }}</strong>
              </p>
            </td>
          </tr>

          {{-- Campus Banner --}}
          <tr>
            <td style="background-color:#CBD300;padding:10px 40px;">
              <p style="margin:0;font-size:12px;font-weight:bold;color:#7F622C;letter-spacing:1px;text-transform:uppercase;">
                {{ $feedback->campus?->name ?? 'General — No Campus Selected' }}
              </p>
            </td>
          </tr>

          {{-- Body --}}
          <tr>
            <td style="padding:36px 40px;">

              {{-- Details --}}
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f0ead8;width:140px;vertical-align:top;">
                    <span style="font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.5px;color:#9e8a6a;">Category:</span>
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #f0ead8;vertical-align:top;">
                    <span style="font-size:14px;color:#2a1f0d;">{{ ucfirst($feedback->category) }}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f0ead8;width:140px;vertical-align:top;">
                    <span style="font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.5px;color:#9e8a6a;">Subject:</span>
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #f0ead8;vertical-align:top;">
                    <span style="font-size:14px;color:#2a1f0d;">{{ $feedback->subject }}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f0ead8;width:140px;vertical-align:top;">
                    <span style="font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.5px;color:#9e8a6a;">Campus:</span>
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #f0ead8;vertical-align:top;">
                    <span style="font-size:14px;color:#2a1f0d;">{{ $feedback->campus?->name ?? 'Not specified' }}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f0ead8;width:140px;vertical-align:top;">
                    <span style="font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.5px;color:#9e8a6a;">Rating:</span>
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #f0ead8;vertical-align:top;">
                    @if($feedback->rating)
                      <span style="font-size:16px;color:#CBD300;">{{ str_repeat('★', $feedback->rating) }}<span style="color:#d4c9b0;">{{ str_repeat('★', 5 - $feedback->rating) }}</span></span>
                      <span style="font-size:13px;color:#9e8a6a;margin-left:6px;">({{ $feedback->rating }} / 5)</span>
                    @else
                      <span style="font-size:14px;color:#9e8a6a;font-style:italic;">Not rated</span>
                    @endif
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;width:140px;vertical-align:top;">
                    <span style="font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.5px;color:#9e8a6a;">Submitted:</span>
                  </td>
                  <td style="padding:10px 0;vertical-align:top;">
                    <span style="font-size:14px;color:#2a1f0d;">{{ $feedback->created_at->format('d M Y, H:i') }}</span>
                  </td>
                </tr>
              </table>

              {{-- Message Box --}}
              <p style="margin:0 0 10px;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.5px;color:#9e8a6a;">Message:</p>
              <div style="background-color:#f7f3ec;border-left:4px solid #CBD300;border-radius:6px;padding:20px 24px;">
                <p style="margin:0;font-size:15px;line-height:1.8;color:#2a1f0d;">{{ $feedback->message }}</p>
              </div>

              {{-- Button --}}
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:32px;">
                <tr>
                  <td align="center">
                    <a href="{{ config('app.url') }}"
                       style="display:inline-block;background-color:#7F622C;color:#CBD300;text-decoration:none;font-size:13px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;padding:14px 36px;border-radius:6px;">
                      View Dashboard
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          {{-- Footer --}}
          <tr>
            <td style="background-color:#f7f3ec;border-top:1px solid #e8dfc8;padding:20px 40px;text-align:center;">
              <p style="margin:0;font-size:11px;color:#9e8a6a;line-height:1.8;">
                This feedback was submitted anonymously via <strong>Dream Campus</strong>.<br>
                No personal data was collected or stored.<br><br>
                © {{ date('Y') }} Kenya School of Government · Integrated Management System
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
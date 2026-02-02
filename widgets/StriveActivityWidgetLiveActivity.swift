import ActivityKit
import WidgetKit
import SwiftUI

struct StriveActivityWidgetLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: StriveActivityAttributes.self) { context in
            // Lock Screen / Banner UI
            HStack {
                // Left: Icon + Type
                VStack(alignment: .leading) {
                    Image(systemName: "figure.run")
                        .foregroundColor(Color(hex: "#D64933"))
                        .font(.title2)
                    Text(context.attributes.activityType)
                        .font(.caption)
                        .foregroundColor(.gray)
                }
                
                Spacer()
                
                // Middle: Metrics (Distance / Time)
                VStack(alignment: .center) {
                    Text(context.state.title)
                        .font(.system(size: 32, weight: .heavy, design: .rounded))
                        .foregroundColor(.white)
                    
                    if let subtitle = context.state.subtitle {
                        Text(subtitle)
                            .font(.headline)
                            .foregroundColor(.gray)
                    }
                }
                
                Spacer()
                
                // Right: Status
                VStack(alignment: .trailing) {
                     if let state = context.state.activityState {
                        Text(state.uppercased())
                            .font(.caption2)
                            .fontWeight(.bold)
                            .padding(6)
                            .background(state == "recording" ? Color(hex: "#D64933") : Color.gray)
                            .foregroundColor(.white)
                            .clipShape(Capsule())
                     } else {
                         // Fallback or use a static icon if no state
                         Image(systemName: "figure.run.circle.fill")
                            .foregroundColor(Color(hex: "#D64933"))
                     }
                }
            }
            .padding()
            .activityBackgroundTint(Color.black)
            .activitySystemActionForegroundColor(Color.white)

        } dynamicIsland: { context in
            DynamicIsland {
                // Expanded UI
                DynamicIslandExpandedRegion(.leading) {
                    HStack {
                        Image(systemName: "figure.run")
                            .foregroundColor(Color(hex: "#D64933"))
                        Text(context.state.title)
                            .font(.headline)
                            .foregroundColor(.white)
                    }
                }
                DynamicIslandExpandedRegion(.trailing) {
                    Text(context.state.subtitle ?? "--:--")
                        .font(.headline)
                        .monospacedDigit()
                        .foregroundColor(.white)
                }
                DynamicIslandExpandedRegion(.bottom) {
                     // Bottom area in expanded mode
                     HStack {
                         Spacer()
                         if let state = context.state.activityState {
                             Text(state.uppercased())
                                 .font(.caption2)
                                 .padding(4)
                                 .background(Color(hex: "#D64933").opacity(0.2))
                                 .cornerRadius(4)
                                 .foregroundColor(.white)
                         }
                         Spacer()
                     }
                }
            } compactLeading: {
                Image(systemName: "figure.run")
                    .foregroundColor(Color(hex: "#D64933"))
            } compactTrailing: {
                Text(context.state.title) // Show distance in compact
                    .monospacedDigit()
                    .font(.caption)
                    .foregroundColor(.white)
            } minimal: {
                Image(systemName: "figure.run")
                    .foregroundColor(Color(hex: "#D64933"))
            }
            .widgetURL(URL(string: "strive://activity"))
            .keylineTint(Color(hex: "#D64933"))
        }
    }
    
    // Helper for duration formatting
    func formatDuration(seconds: Int) -> String {
        let h = seconds / 3600
        let m = (seconds % 3600) / 60
        let s = seconds % 60
        if h > 0 {
            return String(format: "%d:%02d:%02d", h, m, s)
        } else {
            return String(format: "%02d:%02d", m, s)
        }
    }
}

extension Color {
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 3: // RGB (12-bit)
            (a, r, g, b) = (255, (int >> 8) * 17, (int >> 4 & 0xF) * 17, (int & 0xF) * 17)
        case 6: // RGB (24-bit)
            (a, r, g, b) = (255, int >> 16, int >> 8 & 0xFF, int & 0xFF)
        case 8: // ARGB (32-bit)
            (a, r, g, b) = (int >> 24, int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)
        default:
            (a, r, g, b) = (1, 1, 1, 0)
        }

        self.init(
            .sRGB,
            red: Double(r) / 255,
            green: Double(g) / 255,
            blue: Double(b) / 255,
            opacity: Double(a) / 255
        )
    }
}

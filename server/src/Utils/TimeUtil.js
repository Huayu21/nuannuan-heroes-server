export class TimeUtil {
    static SUNDAY = 0;
    static MONDAY = 1;
    static TUESDAY = 2;
    static WEDNESDAY = 3;
    static THURSDAY = 4;
    static FRIDAY = 5;
    static SATURDAY = 6;
    static UNIX_EPOCH_MS_SINCE_0001 = 62135596800000;

    static seconds(count) {
        return count * 1000;
    }

    static minutes(count) {
        return count * 60000;
    }

    static hours(count) {
        return count * 3600000;
    }

    static days(count) {
        return count * 86400000;
    }

    static addSeconds(ms, count) {
        return ms + TimeUtil.seconds(count);
    }

    static addMinutes(ms, count) {
        return ms + TimeUtil.minutes(count);
    }

    static addHours(ms, count) {
        return ms + TimeUtil.hours(count);
    }

    static addDays(ms, count) {
        return ms + TimeUtil.days(count);
    }

    static addUtcMonths(ms, count) {
        const date = new Date(ms);
        date.setUTCMonth(date.getUTCMonth() + count);
        return date.getTime();
    }

    static utc(year, month, day, hour, minute, second) {
        return Date.UTC(year, month - 1, day, hour, minute, second);
    }

    static startOfUtcDay(ms) {
        const date = new Date(ms);
        return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
    }

    static startOfUtcMonth(ms) {
        const date = new Date(ms);
        return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1);
    }

    static utcDayOfWeek(ms) {
        return new Date(ms).getUTCDay();
    }

    // first anchor + k x period after now
    static nextBoundary(anchorMs, periodMs, nowMs) {
        const periods = Math.floor((nowMs - anchorMs) / periodMs) + 1;
        return anchorMs + Math.max(periods, 0) * periodMs;
    }

    static endAfter(startMs, durationMs) {
        return startMs + durationMs;
    }

    // floor((end - now) / 60 s)
    static remainingMinutes(endMs, nowMs) {
        return Math.floor((endMs - nowMs) / 60000);
    }

    // floor((end - now) / 1 s), may be negative
    static remainingSeconds(endMs, nowMs) {
        return Math.floor((endMs - nowMs) / 1000);
    }

    static unixSeconds(ms) {
        return Math.floor(ms / 1000);
    }

    static msSince0001(ms) {
        return ms + TimeUtil.UNIX_EPOCH_MS_SINCE_0001;
    }

    // text = "yyyy-MM-dd HH:mm:ss" UTC
    static tableTime(text) {
        const [date, time = "00:00:00"] = String(text).split(" ");
        return Date.parse(`${date}T${time}Z`);
    }

    // ticks = 100 ns since 0001-01-01 UTC, as decimal text
    static dotNetTicksText(ms) {
        return (BigInt(Math.round(ms)) * 10000n + BigInt(TimeUtil.UNIX_EPOCH_MS_SINCE_0001) * 10000n).toString();
    }

    // DateTime.ToBinary (Kind = Utc) = ticks | 2^62, as decimal text
    static dotNetBinaryUtcOfTicks(ticks) {
        return (BigInt(ticks) | (1n << 62n)).toString();
    }

    // "yyyy-MM-dd HH:mm" at UTC+8
    static utc8Text(ms) {
        const date = new Date(TimeUtil.addHours(ms, 8));
        const pad = (value) => String(value).padStart(2, "0");
        return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`;
    }
}

import { NextResponse } from 'next/server';

type DaDataSuggestion = {
    value?: string;
    data?: {
        geo_lat?: string | null;
        geo_lon?: string | null;
    };
};

type DaDataResponse = {
    suggestions?: DaDataSuggestion[];
};

const DADATA_ADDRESS_SUGGEST_URL =
    'https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query')?.trim() ?? '';

    if (query.length < 3) {
        return NextResponse.json({ suggestions: [] });
    }

    const token = process.env.DADATA_API_KEY;

    if (!token) {
        return NextResponse.json({ suggestions: [] });
    }

    const response = await fetch(DADATA_ADDRESS_SUGGEST_URL, {
        method: 'POST',
        headers: {
            Accept: 'application/json',
            Authorization: `Token ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            query,
            count: 5,
        }),
    });

    if (!response.ok) {
        return NextResponse.json({ suggestions: [] });
    }

    const data = (await response.json()) as DaDataResponse;

    const suggestions = (data.suggestions ?? [])
        .map((suggestion) => ({
            addressName: suggestion.value ?? '',
            latitude: suggestion.data?.geo_lat ?? '',
            longitude: suggestion.data?.geo_lon ?? '',
        }))
        .filter(
            (suggestion) => suggestion.addressName && suggestion.latitude && suggestion.longitude,
        );

    return NextResponse.json({ suggestions });
}

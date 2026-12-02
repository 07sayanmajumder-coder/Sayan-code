
#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

int main(void)
{
    int number, start, end;
    int i;
    long long result;

    /* Read input from the website server */
    if (scanf("%d %d %d", &number, &start, &end) != 3)
    {
        printf("ERROR: Please enter valid integers.");
        return 1;
    }

    /* Validate multiplier range */
    if (start > end)
    {
        printf("ERROR: Starting multiplier must not exceed ending multiplier.");
        return 1;
    }

    /* Limit the range to 100 results */
    if ((long long)end - start > 99)
    {
        printf("ERROR: Please select a range of at most 100 results.");
        return 1;
    }

    /* Display the multiplication table */
    for (i = start; ; i++)
    {
        result = (long long)number * i;

        printf("%d x %d = %lld\n", number, i, result);

        if (i == end)
        {
            break;
        }
    }

    return 0;
}
